# Composants et patterns

Fichiers sources : `src/components/*.tsx`, `src/App.tsx`, `src/index.css`, `src/data/projects.ts`. Les tailles exactes sont dans `design-system.md` ; ce document décrit l'anatomie, les classes et les règles d'assemblage.

## 1. Carte des sections (`src/App.tsx`)

| Ordre | Composant | id / ancre | Rôle | Composition |
| --- | --- | --- | --- | --- |
| 1 | `Hero` | `#top` | Accroche, identité, CTA vers projets, manifeste | Scène centrée : étoile 3D, titre géant, portrait, barre bas ; puis section « Hey ! » 2 colonnes ; puis manifeste piloté au scroll |
| 2 | `Services` | `#services` | 4 lignes de prestations | Liste de lignes bordées, survol décalé |
| 3 | `Projects` | `#projects` | Projets mis en avant, dépôts GitHub, modale de fiche | Grille de cartes 2 colonnes, puis bloc canvas dépôts avec recherche, puis modale |
| 4 | `Testimonials` | `#testimonials` | 4 citations en cartes sombres | Grille auto-fit minmax 260 px |
| 5 | `About` | `#about` | Pastille statut, déclaration, chiffres, principes, stack | Canvas sans cadre, bande de stats, grille 2 colonnes |
| 6 | `Contact` | `#contact` | Email direct, CTA, formulaire | Canvas sans cadre, grille 1fr / 1.1fr, toast de copie |
| hors | footer | aucun | Copyright et stack | `footer.footer`, texte actuellement en dur en anglais |

Navbar (`Navbar.tsx`) : liens vers `#services`, `#projects`, `#about`, `#contact`. Si on ajoute un lien, la section cible doit exister et l'id doit correspondre. La section `#testimonials` n'est pas dans le menu.

## 2. Inventaire des composants

### `Navbar.tsx`
- `header.navbar-container` fixé en haut, centré (`top: 24px`, 14 px ≤ 640).
- `.navbar-pill` : hauteur 48 px (44 px ≤ 640), fond `--pill-bg`, texte `--pill-text`, rayon full, padding `0 12px 0 24px`, gap 20 px, ombre, bordure blanche 12 %, `backdrop-filter: blur(16px)`.
- `.navbar-brand-title` : Clash Display 700, 1.15 rem (1.05 rem ≤ 640), lien `#top`.
- `.navbar-menu-btn` : 36 × 36 px, rayon 12 px, fond blanc 14 %, glyphe `•••`. C'est le seul contrôle du menu.
- `.navbar-menu-dropdown` : `AnimatePresence`, position absolue top 58 px (52 px ≤ 640), largeur 230 px (max 280 px sur mobile), fond `--pill-bg`, rayon 20 px, padding 16 px, ombre.
- `.navbar-menu-link` : Inter 500 0.95 rem, padding 6 × 10 px, rayon 8 px.
- `.action-btn` : deux boutons (langue, thème), hauteur 34 px, rayon 10 px, Inter 600 0.82 rem, icônes `GlobeIcon`, `MoonIcon`/`SunIcon` taille 15. Libellés thème « Dark »/« Light » codés en anglais.
- État géré : `isOpen` booléen local. Pas d'`aria-expanded`, pas de fermeture au clic extérieur ni à Échap.

### `Hero.tsx`
- `section#top.hero-section` : max 1240 px, padding haut 105 px (90 ≤ 1024, 76 ≤ 640).
- `.hero-stage` : `position: relative`, colonne centrée, marge haute 10 à 20 px.
- `.hero-giant-title` : deux lignes « SOFTWARE » / « ENGINEER », capitales, Clash Display 900 (voir `design-system.md` pour les tailles). Le `F` de SOFTWARE est en `.kern-f`.
- `.hero-3d-star` et `.hero-3d-bolt` : images PNG, largeur `clamp(55px, 8.5vw, 110px)` (36 à 55 px ≤ 640), animations framer-motion en boucle (voir `motion.md`).
- `.hero-portrait-card` : `clamp(150px, 18vw, 230px)` × `clamp(180px, 22vw, 270px)`, marge haute négative -65 px, bordure 4 px `--bg`, rayon `--radius`, fond noir, ombre, `cursor: pointer` et `whileHover scale 1.04` sans action réelle. Image `profile.avatar` en niveaux de gris.
- `.hero-bottom-bar` : copyright `©2026` en Clash Display 700 (taille `clamp(2.2rem, 5.5vw, 4.2rem)`) et tag `.hero-tag-right` (`/ CRÉATEUR DEPUIS 2025`, bilingue via `t()`).
- `.hey-section` : bordure haute, `margin-top: 100px`, `padding-top: 80px`. `.hey-grid` 2 colonnes gap 60 px (1 colonne ≤ 1024, gap 28 px). Colonnes `.hey-col-left` / `.hey-col-right` (classes sans règles CSS dédiées, la grille suffit). CTA `.hey-get-started` : lien `#projects`, pilule `--bg-card`, bordure, padding 10 × 22 px, Clash ? non, Inter 600 0.95 rem, `.arrow-icon` à styler.
- `ManifestoStatement` : composant local, `useScroll` + `useTransform` par mot (opacité 0,2 → 1). `.manifesto-container` centré, marge 120/60 px ; `.manifesto-paragraph` max 1000 px.

### `Services.tsx`
- `section#services.services-section`, padding-top 100 px (50 px ≤ 640).
- `.services-list-rows` : bordure basse ; `.service-row` : bordure haute, padding 32 × 12 px, flex entre titre et tags, survol `--bg-card-hover` + `padding-left: 20px` (12 px ≤ 640).
- `.service-row-title` (Clash Display 600) et `.service-row-tags` (Inter 500 0.9 rem, tags joints par ` • `).
- **Attention** : `serviceItems` est défini localement dans `Services.tsx` et diverge de l'export `services` de `src/data/projects.ts`, non importé. Choisir une source unique avant toute édition.

### `Projects.tsx`
- `section#projects`.
- En-tête `.section-header-flex` : `.section-title-large` (« Projets Récents » / « Featured Projects ») et lien `.view-all-link` vers GitHub (pilule `--bg-card`, bordure, padding 8 × 18 px, Inter 600 0.92 rem).
- Grille `.majd-projects-grid` : `repeat(auto-fit, minmax(440px, 1fr))`, gap 44 px (1 colonne ≤ 1024, gap 28 px ≤ 640).
- Carte `.majd-project-card` : colonne, gap 20 px. Couverture `.majd-card-cover` : hauteur 340 px (220 à 290 px ≤ 640), rayon `--radius` (18 px ≤ 640), bordure `--border-strong`, ombre, survol translation Y -8 px + ombre hover. Contenu `.majd-cover-inner` padding 28 px (16 px ≤ 640) : badge privé `.majd-badge-private` en haut à gauche, tags `.tag-chip` (classe à styler) en bas.
- Si le projet a `live` ou `github`, la couverture est un `<a>` vers l'URL. Sinon, c'est un `<div onClick>` qui ouvre la modale, et le titre `<h3>` est aussi cliquable : inaccessible au clavier, à corriger en `<button>` lors d'une édition de la carte.
- Sous la couverture : `.majd-card-info` (sans règle CSS dédiée), `.majd-card-header` avec `.majd-project-title` et `.majd-project-link` (`↗`), `.majd-project-sub`. Si `readme` existe, un bouton `.btn.btn-secondary` « Détails du projet → » ouvre la modale.
- **Maquettes de couverture** : `ProjectCoverMockup({ repo })` est un `switch` sur `p.repo`. Chaque cas rend une composition dans `.mockup-container` (position absolue, marges internes) avec un des gabarits CSS : `.macos-window-mockup` (Facto), `.phone-mockup` (CinéLyon App, Soma), `.editorial-mockup` (Green Paysages, Aeris), `.browser-mockup` (la majorité), complété par des styles inline pour les couleurs de la miniature.
- **Système de couverture** : trois points à garder alignés pour chaque projet : `repo` exact dans `featuredProjects` (`src/data/projects.ts`), classe `.cover-<slug>` dans `src/index.css`, entrée dans `coverClassMap` et cas dans `ProjectCoverMockup` (`Projects.tsx`). Un décalage donne une couverture sans fond ou sans maquette.
- **Bloc dépôts** `.repos-canvas-block` : marge haute 100 px, padding haut 60 px, bordure haute. `.repos-header` flex, titre `.section-title-large`, recherche `.search-input-wrapper` max 360 px. Champ `.search-input` hauteur 46 px, rayon full, `--bg-card`, focus bordure `--accent` + halo 3 px. Bouton clear `.search-clear-btn` et badge `.search-kbd-badge` (« ⌘K ») à droite. La grille `.repo-list-grid` est `repeat(auto-fill, minmax(320px, 1fr))`, gap 20 px. Carte `.repo-item-card` : fond `--bg-card`, rayon `--radius-sm`, padding 24 px (18 px ≤ 640), ombre, survol Y -4 px. `.repo-item-top`, `.repo-item-name`, `.repo-arrow-icon`, `.repo-item-desc` (2 lignes max), `.repo-meta`, `.repo-lang-chip`, `.repo-lang-dot`, `.repo-github-lbl`.
- **Modale** : `.modal-backdrop` fixe, fond noir 65 %, blur 8 px, padding 24 px (12 px ≤ 640). `.modal-content` : `--bg-card`, largeur max 800 px, `max-height: 85vh` (90vh ≤ 640), overflow-y auto, padding 36 px (22 × 16 px ≤ 640), rayon `--radius` (20 px ≤ 640). `role="dialog"`, `aria-modal="true"`, `aria-labelledby="modal-title"`. `.modal-close` 36 × 36 px en haut à droite, `aria-label` bilingue. Contenu : titre projet, tags, `FormattedReadme`, rangée de boutons `.btn.btn-primary` / `.btn.btn-secondary` (styles manquants). Échap ferme via `useEffect` et verrouille `body.overflow`.
- `FormattedReadme` : parseur maison, pas un markdown complet. Gère `### ` (titres, avec icône selon le mot-clé Présentation/Overview, Fonctionnalités/Features, Architecture/Tech Stack), les listes `- ` (indentation > 2 = niveau 2), le gras `**…**` et le code inline `` `…` ``. Les paragraphes sont `.readme-paragraph`, les titres `.readme-heading`, les listes `.readme-list`, le code `.inline-code` : ces classes sont absentes du CSS actuel.

### `Testimonials.tsx`
- `section#testimonials.testimonials-section`, padding-top 120 px (50 px ≤ 640).
- `.testimonials-grid` : `repeat(auto-fit, minmax(260px, 1fr))`, gap 24 px (16 px ≤ 640).
- `.testimonial-card` : fond sombre dégradé `rgba(24,24,30,.95)` → `rgba(14,14,18,.98)` dans les deux thèmes, texte blanc, rayon `--radius` (18 px ≤ 640), padding 32 px (20 × 16 px ≤ 640), bordure blanche 12 %, ombre, `backdrop-filter: blur(12px)`, pseudo-élément filet lumineux en haut.
- Contenu : `.testimonial-card-top` avec `.quote-mark-icon` (« “ », Georgia serif) et `.testimonial-stars` (#fbbf24, `5.0 ★★★★★`), `.testimonial-quote`, `.testimonial-author` (`.testimonial-avatar` 42 px, `.testimonial-name`, `.testimonial-role`). Les données sont locales au composant ; notes et attributions non sourcées (voir `ux-patterns.md`).

### `About.tsx`
- `section#about.about-canvas-section` : bordure haute, marge haute 100 px, padding haut 100 px (50/40 ≤ 640).
- `.section-header` : sur-titre `.section-tag` avec `.slash` « / » et titre `.section-title-large`. Classes `.section-tag` et `.slash` absentes du CSS actuel.
- `.about-hero-block` : `.status-pill` (pilule `--bg-card`, bordure, padding 8 × 18 px, blur 12 px) contenant `.status-dot-container` (`.status-dot-ping` animé en boucle 2 s + `.status-dot`), `.status-text`, `.status-pill-divider`, `.status-location-badge` (icône pin SVG inline 13 px + `profile.location`). Puis `.about-giant-statement`, `.about-sub-statement`.
- `.about-stats-strip` : flex avec bordures haute/basse, padding 32 px 0, 3 cellules `.about-stat-cell` séparées par `.about-stat-divider` (1 × 50 px). Chiffres 6+ / 10+ / 3 codés en dur. ≤ 640 : grille 1 colonne, bordures pointillées.
- `.about-details-grid` : 2 colonnes gap 60 px (1 colonne ≤ 1024). Colonne principes : `.about-pillars-list`, `.about-pillar-row` (padding-left 20 px), `.about-pillar-line` (filet vertical 2 px avec puce ronde) et `.about-pillar-content`. Colonne stack : `.about-stack-groups`, `.about-stack-label`, `.about-chips-row` avec `.tag-chip`.

### `Contact.tsx`
- `section#contact.contact-canvas-section` : même traitement canvas que À propos.
- `.contact-frameless-grid` : `1fr 1.1fr`, gap 60 px, aligné en haut (1 colonne ≤ 1024).
- Gauche : `.contact-lead-text`, bouton `.contact-direct-email` (pilule `--bg-card`, mono 0.9 rem, padding 12 × 20 px, copie `profile.email` via `navigator.clipboard.writeText`, chip de confirmation), rangée de boutons `.btn.btn-secondary` GitHub et `.btn.btn-primary` mailto (styles manquants).
- Droite : `form.contact-frameless-form` avec 3 `.form-group` (nom, email, message), labels `.form-label` reliés par `htmlFor`, inputs `.form-input` et `.form-textarea` (`--bg-soft`, rayon 14 px, padding 14 × 18 px, focus bordure `--accent`). Bouton submit `.btn.btn-primary` pleine largeur (style manquant), `disabled={isSubmitting}`. Messages `.formSubmitted` (succès vert `--pulse-green`, disparaît après 5 s) et `submitError` (rouge `#ef4444`). Toast `.toast` fixe en bas à droite (pleine largeur ≤ 640) avec `CheckIcon`.
- Envoi réel via `POST https://api.web3forms.com/submit` avec une clé d'accès intégrée au client. Ne pas recopier cette clé dans la documentation ni la déplacer sans demande.

### `Icons.tsx`
SVG inline, `stroke="currentColor"`, `fill="none"`, `strokeWidth` 2 (2,5 pour `CheckIcon`), vues 24 × 24, props `{ className, size }`. Icônes : `GlobeIcon`, `MoonIcon`, `SunIcon`, `LockIcon`, `MailIcon`, `CheckIcon`, `BuildingIcon`, `FilmIcon`, `LeafIcon`, `ZapIcon`, `RocketIcon`, `SparklesIcon`, `ToolsIcon`. Tailles par défaut 14 à 20. Pour une nouvelle icône : même gabarit, pas de dépendance externe.

### `App.tsx` / footer
`footer.footer` : max 1200 px, marge `100px auto 40px`, bordure haute, flex entre deux blocs, Inter 0.85 rem `--text-subtle`. Les deux phrases sont en dur en anglais et ne passent pas par `t()`.

## 3. Classes utilisées dans le JSX mais absentes de `src/index.css`

Constat du 2026-12-20, à revérifier avant d'éditer (le CSS peut avoir changé). Ces classes n'ont aucun style et sont donc des cibles prioritaires de correction :

| Classe(s) | Utilisée dans | Rôle prévu | Cible de style (tokens existants) |
| --- | --- | --- | --- |
| `.btn`, `.btn-primary`, `.btn-secondary` | `Contact.tsx`, `Projects.tsx` (modale et cartes) | Boutons d'action | Base commune : `min-height: 44px`, padding horizontal 18 à 22 px, `border-radius: var(--radius-full)`, Inter 600 0.9 rem, `display: inline-flex`, centrage, `gap: 8px`, transition 0.2 s `--ease`, `:focus-visible` visible. Primaire : `background: var(--pill-bg)`, `color: var(--pill-text)`. Secondaire : `background: var(--bg-card)`, `color: var(--text)`, `border: 1px solid var(--border)`, hover `--bg-soft`. Désactivé : opacité 0.55, `cursor: not-allowed`. |
| `.tag-chip` | `Projects.tsx`, `About.tsx`, `Contact.tsx` | Tag de techno ou de filtre | `display` inline-flex, padding 4 × 10 px, `border-radius: var(--radius-full)`, `background: var(--tag-bg)`, `color: var(--tag-text)`, Inter 500 0.75 rem, `white-space: nowrap`. |
| `.section-tag`, `.slash` | `Projects.tsx` (bloc dépôts), `About.tsx`, `Testimonials.tsx`, `Contact.tsx` | Sur-titre de section | Inter 600 0.75 rem, capitales, `letter-spacing: 0.08em`, `color: var(--text-subtle)` ; `.slash` en `--accent`. |
| `.section-header` | `About.tsx`, `Testimonials.tsx`, `Contact.tsx` | En-tête de section | `display: flex; flex-direction: column; gap: 12px; margin-bottom: 40px`. |
| `.section-subtitle` | `Projects.tsx` (chargement, erreur, vide) | Message d'état | Inter 0.95 rem, `color: var(--text-muted)`, padding vertical 24 px ; ne pas l'enfermer dans une carte. |
| `.readme-heading`, `.readme-paragraph`, `.readme-list`, `.inline-code` | `Projects.tsx` (`FormattedReadme`) | Contenu de fiche projet | Heading : Clash Display 700 1.1 rem, marge 24 px haut ; paragraphe : Inter 0.95 rem, lh 1.65, `--text-muted` ; liste : padding-left 20 px, gap 8 px ; code inline : `--font-mono`, 0.85em, fond `--bg-soft`, rayon 6 px, padding 2 × 6 px. |
| `.majd-card-info`, `.majd-card-header` (partiel), `.hero-bottom-right-group`, `.hey-col-left`, `.hey-col-right`, `.arrow-icon` | `Projects.tsx`, `Hero.tsx` | Conteneurs et flèche | Les conteneurs peuvent rester sans règle si la grille parente suffit ; `.arrow-icon` hérite d'Inter et ne doit pas recevoir la display. |
| `.section-title` | `Projects.tsx` (modale) | Titre de modale | Clash Display 700, `letter-spacing: -0.02em`, taille via style inline existant (2 rem). |

Ne pas corriger ces classes avec des styles inline dans le JSX : les définir dans `src/index.css`, puis vérifier les deux thèmes et les tailles mobiles.

## 4. Ajouter une section

1. Créer un composant dans `src/components/`, l'importer et l'insérer dans `src/App.tsx` au bon endroit du récit (identité → offre → preuves → parcours → contact).
2. Structure : `<section id="..." className="...-section">` avec un `.section-header` (sur-titre + `.section-title-large`).
3. Si la section suit le canvas (À propos, Contact), reprendre `padding-top: 100px; border-top: 1px solid var(--border); margin-top: 100px;` et adapter les breakpoints 1024/640.
4. Tout texte passe par `t(fr, en, lang)`. Vérifier mobile, deux thèmes, mouvement réduit.
5. Ajouter le lien dans `navLinks` (`Navbar.tsx`) seulement si la section doit être dans le menu.

## 5. Ajouter ou modifier un projet mis en avant

1. Ajouter ou éditer l'entrée dans `featuredProjects` (`src/data/projects.ts`) : `name`, `repo` exact, `description.fr/en`, `tags`, `github`/`live` si publics, `isPrivate` si privé, `readme.fr/en` si une fiche modale est proposée.
2. Si le `repo` est privé ou sans lien, l'exclusion de l'API GitHub se fait par `featuredNames` (déduplication automatique) et éventuellement `excludedRepos`.
3. Ajouter `.cover-<slug>` dans `src/index.css` (dégradé sombre propre au projet, 3 arrêts cohérents avec les autres).
4. Ajouter l'entrée dans `coverClassMap` et le cas dans `ProjectCoverMockup` (`Projects.tsx`) pour que la couverture affiche sa miniature.
5. Vérifier que la carte reste lisible en clair/sombre, que les tags ne débordent pas (3 tags maximum affichés sur la couverture), et que la modale s'ouvre/ferme au clavier et à Échap.
6. Ne pas inventer de chiffres, d'URLs ni de captures : `live` et `github` doivent être réels.
