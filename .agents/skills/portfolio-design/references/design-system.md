# Design system : tokens et mécaniques réels

Source unique : `src/index.css`, `index.html`, `src/theme.tsx`, `src/i18n.tsx`, `vite.config.ts`. Si une valeur diverge entre ce document et le code, le code gagne : corriger ce document.

## 1. Tokens de thème

Déclarés dans `:root` (clair) et `:root[data-theme="dark"]` (sombre) dans `src/index.css`.

| Token | Rôle | Clair | Sombre |
| --- | --- | --- | --- |
| `--bg` | Fond canvas | `#f5f2eb` | `#0a0a0c` |
| `--bg-card` | Surface carte, champ, dropdown | `#ffffff` | `#141418` |
| `--bg-card-hover` | Survole de ligne ou carte douce | `#ece8df` | `#1f1f26` |
| `--bg-soft` | Champs, bouton doux, fond secondaire | `#eae5da` | `#1a1a20` |
| `--text` | Encre principale | `#000000` | `#ffffff` |
| `--text-muted` | Texte secondaire | `#444444` | `#9999a6` |
| `--text-subtle` | Métadonnées, labels, footer | `#666666` | `#777788` |
| `--border` | Filet et bordure standard | `rgba(0, 0, 0, 0.1)` | `rgba(255, 255, 255, 0.1)` |
| `--border-strong` | Bordure active ou appuyée | `rgba(0, 0, 0, 0.22)` | `rgba(255, 255, 255, 0.22)` |
| `--accent` | Accent, focus, toast | `#000000` | `#ffffff` |
| `--accent-text` | Texte sur accent | `#ffffff` | `#0a0a0c` |
| `--pill-bg` | Fond navbar, dropdown, CTA | `#111111` | `#1c1c22` |
| `--pill-text` | Texte sur pilule | `#ffffff` | `#ffffff` |
| `--tag-bg` | Fond tag (classe `.tag-chip` à créer) | `#e6e1d5` | `#22222c` |
| `--tag-text` | Texte tag (classe `.tag-chip` à créer) | `#111111` | `#ffffff` |
| `--shadow` | Élévation standard | `0 12px 36px -6px rgba(0, 0, 0, 0.06)` | `0 12px 36px -6px rgba(0, 0, 0, 0.5)` |
| `--shadow-hover` | Élévation au survol | `0 24px 48px -10px rgba(0, 0, 0, 0.12)` | `0 24px 48px -10px rgba(0, 0, 0, 0.7)` |
| `--pulse-green` | Disponibilité, succès | `#10b981` | `#10b981` |

### Contrastes mesurés (WCAG 2.1, calcul sur les hex)

| Combinaison | Ratio | Verdict texte normal (4,5:1) |
| --- | --- | --- |
| `--text` sur `--bg` clair | 18,78:1 | OK |
| `--text-muted` sur `--bg` clair | 8,71:1 | OK |
| `--text-subtle` sur `--bg` clair | 5,14:1 | OK |
| `--text-subtle` sur `--bg-soft` clair | 4,57:1 | Limite |
| `#ffffff` sur badge privé `#e11d48` | 4,70:1 | OK |
| `--text` sur `--bg` sombre | 19,78:1 | OK |
| `--text-muted` sur `--bg` sombre | 7,03:1 | OK |
| `--text-subtle` sur `--bg` sombre | 4,50:1 | Limite |
| `--text-subtle` sur `--bg-card` sombre | 4,18:1 | ÉCHEC |
| `--text-muted` sur `--bg-card` sombre | 6,53:1 | OK |
| `--text-subtle` sur `--bg-soft` sombre | 3,94:1 | ÉCHEC |

Usage concerné par l'échec en sombre : `.repo-meta`, `.repo-github-lbl`, `.about-stat-label`, `.search-kbd-badge`, `.footer` quand ils sont posés sur `--bg-card` ou `--bg-soft`. Correctif : utiliser `--text-muted` ou éclaircir `--text-subtle` en sombre, puis remesurer. Le point vert #10b981 sur le papier clair (2,27:1) est un indicateur non textuel doublé par le libellé « Disponible », donc l'information ne dépend pas de la couleur seule.

## 2. Typographie : valeurs exactes

| Élément | Classe | Polices / poids | Taille |
| --- | --- | --- | --- |
| Hero | `.hero-giant-title` | Clash Display 900 | `clamp(3.4rem, 12vw, 10.8rem)`, lh 0.85, ls -0.04em, capitales |
| Hero ≤ 640 | idem | 900 | `clamp(1.9rem, 9.2vw, 3.5rem)`, lh 0.92 |
| Hero ≤ 380 | idem | 900 | `clamp(1.65rem, 8.8vw, 2.3rem)` |
| Titre de section | `.section-title-large` | Clash Display 700 | `clamp(2.5rem, 5.5vw, 4.2rem)`, lh 1.05, ls -0.03em |
| Titre de section ≤ 640 | idem | 700 | `clamp(2rem, 7.5vw, 2.8rem)`, puis 1.8rem ≤ 380 |
| Hey | `.hey-title` | Clash Display 700 | `clamp(3rem, 6vw, 5rem)`, lh 1, ls -0.03em |
| Manifeste | `.manifesto-paragraph` | Clash Display 600 | `clamp(1.8rem, 3.8vw, 3.2rem)`, lh 1.25, ls -0.03em |
| Intro Hey forte | `.hey-bold-intro` | Inter 700 | `clamp(1.25rem, 2.2vw, 1.6rem)`, lh 1.4 |
| Bio Hey | `.hey-light-bio` | Inter 400 | `clamp(1.02rem, 1.5vw, 1.15rem)`, lh 1.65 |
| Ligne service | `.service-row-title` | Clash Display 600 | `clamp(1.4rem, 2.5vw, 2.2rem)`, 1.35rem ≤ 640 |
| Tags de service | `.service-row-tags` | Inter 500 | 0.9rem |
| Titre projet | `.majd-project-title` | Clash Display 700 | 1.7rem (1.4rem ≤ 640), ls -0.02em |
| Sous-titre projet | `.majd-project-sub` | Inter 400 | 0.95rem, lh 1.55 |
| Nom de dépôt | `.repo-item-name` | Clash Display 700 | 1.15rem, ls -0.01em |
| Description dépôt | `.repo-item-desc` | Inter 400 | 0.9rem, lh 1.55, clamp 2 lignes |
| Méta dépôt | `.repo-meta`, `.repo-github-lbl` | Inter 400/600 | 0.8rem / 0.78rem |
| Citation témoignage | `.testimonial-quote` | Inter 400 | 0.96rem, lh 1.65 |
| Nom / rôle témoignage | `.testimonial-name`, `.testimonial-role` | Clash Display 700 / Inter 400 | 0.98rem / 0.8rem |
| Déclaration À propos | `.about-giant-statement` | Clash Display 700 | `clamp(1.6rem, 3.2vw, 2.6rem)`, lh 1.3 |
| Sous-déclaration | `.about-sub-statement` | Inter 400 | `clamp(1.02rem, 1.6vw, 1.18rem)`, lh 1.65 |
| Chiffre stat | `.about-stat-number` | Clash Display 800 | `clamp(2.8rem, 4.5vw, 4rem)` |
| Label stat | `.about-stat-label` | Inter 600 | 0.82rem, capitales, ls 0.05em |
| Titre de colonne | `.about-col-title` | Clash Display 700 | 1.35rem |
| Label de stack | `.about-stack-label` | Clash Display 700 | 0.8rem, capitales, ls 0.06em |
| Lead contact | `.contact-lead-text` | Inter 400 | 1.15rem, lh 1.65 |
| Email direct | `.contact-direct-email` | Mono 500 | 0.9rem (0.8rem ≤ 640) |
| Champs | `.form-input`, `.form-textarea` | Inter 400 | 0.95rem (0.9rem ≤ 640) |
| Titre modale | inline `.section-title` | Inter par défaut | 2rem |
| Sous-titre fiche | `.markdown-body h3` | Clash Display 700 | 1.3rem |
| Pied de page | `.footer` | Inter 400 | 0.85rem |

**Chargement des polices** (`index.html`) : Clash Display via `api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700&display=swap` ; Inter 300 à 800 et Space Grotesk 500 à 700 via Google Fonts. `--font-display` retombe sur Space Grotesk puis système ; `--font-body` sur système. Les poids 900 (hero) et 800 (stats) ne sont pas fournis par Fontshare ici : rendu synthétique. Toute nouvelle règle doit rester dans les poids chargés.

**Exceptions signature** : voir la liste fermée dans `design-direction.md` §5. En dehors de ces classes et des titres ≥ 1,35 rem, le texte est en Inter.

## 3. Espacement, rayons, ombres

- **Échelle d'espacement utilisée** : 4, 8, 12, 16, 20, 24, 28, 32, 36, 40, 44, 48, 60, 80, 100, 120 px. Gouttières principales : 60 px (grilles 2 colonnes À propos/Contact), 44 px (grille projets), 24 px (témoignages et dépôts), 20 px (grille dépôts). Paddings de section : 120 px haut / 24 px latéral (80/20 ≤ 1024, 56/16 ≤ 640).
- **Rayons** : `--radius: 24px` (couvertures projets, portrait, cartes témoignages, conteneur de modale) ; `--radius-sm: 14px` (carte dépôt, champs, textarea) ; `--radius-full: 9999px` (navbar, CTA pilules, champ de recherche, toast, badge privé, pastille) ; valeurs locales : 18 px (cover mobile, carte témoignage mobile, portrait mobile, modale mobile), 20 px (dropdown, modale mobile), 14 px (mockups éditoriaux), 12 px (bouton menu, mockups navigateur/macOS/fenêtre), 10 px (boutons d'action du menu), 8 px (liens du menu, rangées internes), 6 px (badges internes).
- **Ombres** : `--shadow` et `--shadow-hover` pour cartes et pastille ; ombres dédiées plus fortes pour navbar (`0 16px 32px rgba(0,0,0,.25)`), dropdown (`0 20px 40px rgba(0,0,0,.4)`), portrait (`0 24px 48px rgba(0,0,0,.25)`), modale (`0 25px 50px -12px rgba(0,0,0,.5)`), cartes témoignages (`0 16px 36px rgba(0,0,0,.4)`). Le reste est plat.
- **Grain** : `body::before` fixe, `pointer-events: none`, `z-index: 9999`, `background-image: url("/grain.png")` (réécrit en `/portfolio/grain.png` au build), `opacity: 0.04`.

## 4. Breakpoints et pile (z-index)

| Breakpoint | Effets structurants |
| --- | --- |
| `> 1024px` | Grilles 2 colonnes, paddings 120/24, navbar top 24 px |
| `≤ 1024px` | Sections 80/20, hero 90/20, `.hey-grid`, `.about-details-grid`, `.contact-frameless-grid` et `.majd-projects-grid` en 1 colonne, en-tête dépôts en colonne, recherche 100 % |
| `≤ 640px` | Sections 56/16, hero 76/16, navbar top 14 px, pilule 44 px, hero titre/portrait/étoiles et éclair réduits, stats en grille 1 colonne avec filets pointillés, grilles en 1 colonne, badge `⌘K` masqué, modale et toast adaptés, footer centré |
| `≤ 380px` | Hero, portrait, copyright, tag et titre de section réduits une dernière fois |

Pile : grain `9999` (non interactif) > toast `3000` > modale `2000` > navbar `1000` > contenu. `html { scroll-behavior: smooth }`, désactivé en mouvement réduit.

## 5. Thème et langue

- **Thème** (`src/theme.tsx`) : `Theme = "light" | "dark"`. Valeur initiale dans `localStorage["theme"]`, sinon `matchMedia("(prefers-color-scheme: dark)")`. L'effet écrit `document.documentElement.dataset.theme = theme` et persiste `theme`. Le CSS cible `:root[data-theme="dark"]`.
- **Langue** (`src/i18n.tsx`) : `Lang = "fr" | "en"`. Valeur initiale dans `localStorage["lang"]`, sinon `navigator.language.startsWith("fr")`. L'effet persiste `lang`. Helper `t(fr, en, lang)` sans dictionnaire centralisé : chaque composant fournit ses deux chaînes.
- **Ordre des providers** (`src/App.tsx`) : `ThemeProvider` puis `I18nProvider`. `main.tsx` monte l'app dans `StrictMode`.

## 6. Base de déploiement

- `vite.config.ts` : `base: '/portfolio/'`. Le site est servi sous `https://abdu-63.github.io/portfolio/`.
- En JS/TSX : `import.meta.env.BASE_URL` pour `photo-de-profil.jpg` (`profile.avatar`), `3d-star.png`, `3d-bolt.png`.
- Dans `src/index.css` (`url("/grain.png")`) et `index.html` (`href="/favicon.png"`), Vite préfixe bien `/portfolio/` au build (vérifié dans `dist/`), mais pour tout nouveau chemin construit dynamiquement, utiliser `BASE_URL`.
- Le dossier `public/` contient `photo-de-profil.jpg`, `3d-star.png`, `3d-bolt.png`, `grain.png`, `favicon.png`, `favicon.svg`. Ne pas supprimer les PNG utilisés.

## 7. Comment lire les tokens avant d'éditer

```bash
rg -n ':root|--font-|--radius|--ease|--bg:|--text:|--accent:' src/index.css
rg -n 'useLang|useTheme|BASE_URL' src/components src/data
```

En cas de doute sur une classe : `rg -n '^\\.ma-classe' src/index.css`. Si aucune règle ne sort, la classe n'existe pas encore (voir `components.md`, section classes manquantes).
