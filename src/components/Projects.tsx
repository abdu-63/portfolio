import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLang, t } from "../i18n";
import { featuredProjects, githubUsername, excludedRepos, projectCovers, type FeaturedProject } from "../data/projects";
import { LockIcon, RocketIcon, SparklesIcon, ToolsIcon } from "./Icons";

interface Repo {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  fork: boolean;
  homepage: string | null;
}

function parseFormattedText(text: string) {
  const parts = text.split(/(\*\*.*?\*\*|`.*?`)/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return <code key={index} className="inline-code">{part.slice(1, -1)}</code>;
    }
    return part;
  });
}

function FormattedReadme({ content }: { content: string }) {
  const lines = content.split("\n");
  const elements: ReactNode[] = [];
  let currentList: { indent: number; text: string }[] = [];

  const flushList = (keyPrefix: string) => {
    if (currentList.length === 0) return;
    elements.push(
      <ul key={`list-${keyPrefix}`} className="readme-list">
        {currentList.map((item, idx) => (
          <li key={idx} style={{ marginLeft: item.indent > 0 ? "1.2rem" : 0 }}>
            {parseFormattedText(item.text)}
          </li>
        ))}
      </ul>
    );
    currentList = [];
  };

  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (!trimmed) {
      flushList(`${idx}`);
      return;
    }

    if (trimmed.startsWith("### ")) {
      flushList(`${idx}`);
      const rawText = trimmed.slice(4).replace(/^[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F600}-\u{1F64F}\u{1F680}-\u{1F6FF}\s]+/u, "");
      let iconNode: ReactNode = null;
      if (rawText.includes("Présentation") || rawText.includes("Overview")) {
        iconNode = <RocketIcon size={16} />;
      } else if (rawText.includes("Fonctionnalités") || rawText.includes("Features")) {
        iconNode = <SparklesIcon size={16} />;
      } else if (rawText.includes("Architecture") || rawText.includes("Tech Stack")) {
        iconNode = <ToolsIcon size={16} />;
      }
      elements.push(
        <h4 key={`h-${idx}`} className="readme-heading">
          {iconNode}
          <span>{rawText}</span>
        </h4>
      );
    } else if (trimmed.startsWith("- ")) {
      const indent = line.search(/\S/);
      currentList.push({ indent: indent > 2 ? 1 : 0, text: trimmed.slice(2) });
    } else {
      flushList(`${idx}`);
      elements.push(
        <p key={`p-${idx}`} className="readme-paragraph">
          {parseFormattedText(trimmed)}
        </p>
      );
    }
  });

  flushList("end");

  return <div className="markdown-body">{elements}</div>;
}

const languageColorMap: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Swift: "#f05138",
  Python: "#3572a5",
  C: "#555555",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Rust: "#dea584",
};

export default function Projects() {
  const { lang } = useLang();
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState<FeaturedProject | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(false);
    fetch(`https://api.github.com/users/${githubUsername}/repos?per_page=100&sort=updated`)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((data: Repo[]) => {
        if (cancelled) return;
        const featuredNames = new Set(featuredProjects.map((p) => p.repo));
        const others = data
          .filter((r) => !r.fork)
          .filter((r) => !featuredNames.has(r.name))
          .filter((r) => !excludedRepos.includes(r.name));
        setRepos(others);
      })
      .catch(() => {
        if (!cancelled) setError(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  useEffect(() => {
    const handleShortcut = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
        searchInputRef.current?.select();
      }
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => {
      modalRef.current?.querySelector<HTMLElement>(".modal-close")?.focus();
    }, 0);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
        return;
      }
      if (e.key === "Tab" && modalRef.current) {
        const focusables = Array.from(
          modalRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) {
          e.preventDefault();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      lastFocusedRef.current?.focus();
    };
  }, [selectedProject]);

  const openProject = (project: FeaturedProject) => {
    lastFocusedRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setSelectedProject(project);
  };

  const filteredRepos = repos.filter((r) =>
    r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (r.description && r.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
    (r.language && r.language.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <section id="projects">
      <div className="section-header-flex">
        <h2 className="section-title-large">{t("Projets Récents", "Featured Projects", lang)}</h2>
        <a href={`https://github.com/${githubUsername}`} target="_blank" rel="noreferrer" className="view-all-link">
          <span>{t("Voir tous les repos", "View All Work", lang)}</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div className="majd-projects-grid">
        {featuredProjects.map((p, i) => {
          const targetUrl = p.live || p.github;
          const coverFile = projectCovers[p.repo];
          const coverSrc = coverFile ? `${import.meta.env.BASE_URL}projects/${coverFile}` : null;
          const coverAlt = t(`Aperçu du projet ${p.name}`, `Preview of ${p.name}`, lang);

          const coverContent = (
            <>
              {coverSrc ? (
                <img className="majd-cover-img" src={coverSrc} alt={coverAlt} loading="lazy" decoding="async" />
              ) : (
                <div className="majd-cover-placeholder" aria-hidden="true">
                  <span className="majd-cover-placeholder-name">{p.name}</span>
                  <span className="majd-cover-placeholder-note">{t("Aperçu à venir", "Preview coming soon", lang)}</span>
                </div>
              )}

              <div className="majd-cover-inner">
                {p.isPrivate ? (
                  <span className="majd-badge-private">
                    <LockIcon size={12} /> {t("Projet Privé", "Private Project", lang)}
                  </span>
                ) : <div />}

                <div className="majd-cover-tags">
                  {p.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="tag-chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </>
          );

          return (
            <motion.article
              key={p.repo}
              className="majd-project-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              {targetUrl ? (
                <a href={targetUrl} target="_blank" rel="noreferrer" className="majd-card-cover">
                  {coverContent}
                </a>
              ) : p.readme ? (
                <button
                  type="button"
                  className="majd-card-cover"
                  onClick={() => openProject(p)}
                  aria-label={t(`Ouvrir les détails de ${p.name}`, `Open ${p.name} details`, lang)}
                >
                  {coverContent}
                </button>
              ) : (
                <div className="majd-card-cover">{coverContent}</div>
              )}

              <div className="majd-card-info">
                <div className="majd-card-header">
                  <h3 className="majd-project-title">
                    {targetUrl ? (
                      <a href={targetUrl} target="_blank" rel="noreferrer" className="majd-project-title-link">
                        {p.name}
                      </a>
                    ) : p.readme ? (
                      <button type="button" className="majd-project-title-btn" onClick={() => openProject(p)}>
                        {p.name}
                      </button>
                    ) : p.name}
                  </h3>
                  {p.live ? (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noreferrer"
                      className="majd-project-link"
                      aria-label={t(`Ouvrir ${p.name}`, `Open ${p.name}`, lang)}
                    >
                      ↗
                    </a>
                  ) : p.github ? (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noreferrer"
                      className="majd-project-link"
                      aria-label={t(`Voir ${p.name} sur GitHub`, `View ${p.name} on GitHub`, lang)}
                    >
                      ↗
                    </a>
                  ) : null}
                </div>
                <p className="majd-project-sub">{p.description[lang]}</p>

                {p.readme && (
                  <button
                    type="button"
                    className="btn btn-secondary majd-details-btn"
                    onClick={() => openProject(p)}
                  >
                    {t("Détails du projet →", "Project details →", lang)}
                  </button>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* GitHub Open Source Repos Section (Frameless Canvas) */}
      <div className="repos-canvas-block">
        <div className="repos-header">
          <div>
            <div className="section-tag">
              <span className="slash">/</span> GITHUB REPOSITORIES
            </div>
            <h3 className="section-title-large" style={{ marginTop: "6px" }}>
              {t("Tous mes Dépôts Publics", "All Open Source Repositories", lang)}
            </h3>
          </div>

          <div className="search-input-wrapper">
            <span className="search-icon" aria-hidden="true">🔍</span>
            <input
              ref={searchInputRef}
              type="text"
              className="search-input"
              aria-label={t("Rechercher un dépôt", "Search repository", lang)}
              placeholder={t("Rechercher un dépôt...", "Search repository...", lang)}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery ? (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => setSearchQuery("")}
                aria-label={t("Effacer la recherche", "Clear search", lang)}
              >
                ✕
              </button>
            ) : (
              <span className="search-kbd-badge" aria-hidden="true">⌘K</span>
            )}
          </div>
        </div>

        {loading ? (
          <p className="section-subtitle" role="status">
            {t("Chargement des dépôts GitHub…", "Loading GitHub repositories…", lang)}
          </p>
        ) : error ? (
          <div className="section-status" role="alert">
            <p className="section-subtitle">
              {t(
                "Impossible de charger les dépôts depuis GitHub. Réessayez plus tard.",
                "Couldn't load repositories from GitHub. Please try again later.",
                lang,
              )}
            </p>
            <button type="button" className="btn btn-secondary" onClick={() => setReloadKey((k) => k + 1)}>
              {t("Réessayer", "Try again", lang)}
            </button>
          </div>
        ) : filteredRepos.length === 0 ? (
          <p className="section-subtitle" role="status">
            {t("Aucun dépôt ne correspond à votre recherche.", "No repository matches your search.", lang)}
          </p>
        ) : (
          <div className="repo-list-grid">
            {filteredRepos.map((r, idx) => {
              const langColor = r.language ? (languageColorMap[r.language] || "#888888") : null;
              return (
                <motion.a
                  key={r.name}
                  href={r.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="repo-item-card"
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3, delay: Math.min(idx * 0.04, 0.3) }}
                >
                  <div className="repo-item-top">
                    <h4 className="repo-item-name">{r.name}</h4>
                    <span className="repo-arrow-icon" aria-hidden="true">↗</span>
                  </div>

                  <p className="repo-item-desc">
                    {r.description ?? t("Pas de description disponible.", "No description available.", lang)}
                  </p>

                  <div className="repo-meta">
                    {r.language ? (
                      <span className="repo-lang-chip">
                        <span className="repo-lang-dot" style={{ background: langColor || "#888" }} />
                        {r.language}
                      </span>
                    ) : <span />}
                    <span className="repo-github-lbl">GitHub</span>
                  </div>
                </motion.a>
              );
            })}
          </div>
        )}
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && selectedProject.readme ? (
          <div className="modal-backdrop" onClick={() => setSelectedProject(null)}>
            <motion.div
              ref={modalRef}
              className="modal-content"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
              tabIndex={-1}
            >
              <button
                type="button"
                className="modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label={t("Fermer la fenêtre", "Close modal", lang)}
              >
                ✕
              </button>

              <div style={{ marginBottom: "24px" }}>
                <h3 id="modal-title" className="section-title" style={{ fontSize: "2rem", marginTop: 0 }}>
                  {selectedProject.name}
                </h3>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "12px" }}>
                  {selectedProject.tags.map((tag) => (
                    <span key={tag} className="tag-chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <FormattedReadme content={selectedProject.readme[lang]} />

              <div className="modal-actions">
                {selectedProject.live ? (
                  <a href={selectedProject.live} target="_blank" rel="noreferrer" className="btn btn-primary">
                    {t("Visiter le site ↗", "Visit website ↗", lang)}
                  </a>
                ) : null}
                {selectedProject.github ? (
                  <a href={selectedProject.github} target="_blank" rel="noreferrer" className="btn btn-secondary">
                    GitHub ↗
                  </a>
                ) : null}
                <button type="button" className="btn btn-secondary" onClick={() => setSelectedProject(null)}>
                  {t("Fermer", "Close", lang)}
                </button>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
