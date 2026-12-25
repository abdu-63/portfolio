import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLang, t } from "../i18n";
import { useTheme } from "../theme";
import { GlobeIcon, MoonIcon, SunIcon } from "./Icons";

const navLinks = [
  { id: "services", fr: "Services", en: "Services" },
  { id: "projects", fr: "Réalisations", en: "Works" },
  { id: "experience", fr: "Parcours", en: "Experience" },
  { id: "about", fr: "À propos", en: "About" },
  { id: "contact", fr: "Contact", en: "Contact" },
];

export default function Navbar() {
  const { lang, setLang } = useLang();
  const { theme, toggle } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const handlePointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isOpen]);

  return (
    <header ref={containerRef} className="navbar-container">
      <div className="navbar-pill">
        <a href="#top" className="navbar-brand-title">
          Abdu
        </a>
        <button
          ref={menuButtonRef}
          type="button"
          className="navbar-menu-btn"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={t("Menu de navigation", "Toggle navigation menu", lang)}
          aria-expanded={isOpen}
          aria-controls="navbar-menu"
        >
          <span className="dots-icon" aria-hidden="true">•••</span>
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="navbar-menu"
            className="navbar-menu-dropdown"
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <nav className="navbar-menu-links" aria-label={t("Navigation principale", "Main navigation", lang)}>
              {navLinks.map((l) => (
                <a
                  key={l.id}
                  href={`#${l.id}`}
                  className="navbar-menu-link"
                  onClick={() => setIsOpen(false)}
                >
                  {l[lang]}
                </a>
              ))}
            </nav>

            <div className="navbar-menu-divider" />

            <div className="navbar-menu-actions">
              <button
                type="button"
                className="action-btn"
                onClick={() => setLang(lang === "fr" ? "en" : "fr")}
                aria-label={t("Changer de langue", "Change language", lang)}
              >
                <GlobeIcon size={15} /> {lang === "fr" ? "EN" : "FR"}
              </button>

              <button
                type="button"
                className="action-btn"
                onClick={toggle}
                aria-label={t("Basculer entre thème clair et sombre", "Toggle light and dark theme", lang)}
              >
                {theme === "light" ? (
                  <>
                    <MoonIcon size={15} /> {t("Sombre", "Dark", lang)}
                  </>
                ) : (
                  <>
                    <SunIcon size={15} /> {t("Clair", "Light", lang)}
                  </>
                )}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
