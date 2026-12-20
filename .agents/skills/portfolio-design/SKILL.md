---
name: portfolio-design
description: "Direction visuelle, design system et UX du portfolio personnel d'Abdu (React 19, TypeScript, Vite 8, framer-motion, CSS pur, bilingue FR/EN, thèmes clair et sombre). Utiliser pour créer, modifier, refaire ou auditer toute interface du portfolio : hero, services, cartes projets, maquettes de couverture, dépôts GitHub, témoignages, à propos, contact, navbar, modale, formulaire, styles, tokens, animations, responsive, accessibilité, contraste, copie. Déclencher sur « modifie le portfolio », « refais le hero », « ajoute une section », « change le style de… », « audite l'UX », « corrige un bug visuel », « vérifie les thèmes », « ajoute un projet »."
---

# Portfolio d'Abdu : direction et design system

Portfolio personnel monopage (React 19, Vite 8, framer-motion, feuille unique `src/index.css`). Le langage visuel est éditorial : canvas papier chaud ou obsidienne, typographie géante, maquettes de projets encadrées, grain discret. Le code est la source de vérité : ce skill le décrit et le cadre, il ne le remplace pas.

> Dérive documentaire connue : `README.md` et `AGENTS.md` annoncent un design « inspiré d'Apple » ; `src/index.css` se déclare `1:1 MAJD FRAMER PORTFOLIO COMPLETE DESIGN SYSTEM` et c'est le CSS qui fait foi. Pour toute ambiguïté visuelle, lire le CSS et le composant, pas le README.

## Workflow

1. **Cadrer.** Lis `AGENTS.md`, les tokens de `src/index.css` (`:root` et `:root[data-theme="dark"]`), le composant concerné et `src/data/projects.ts`. Repère les états à couvrir : clair/sombre, FR/EN, chargement/erreur/vide/succès, mobile ≤ 1024 puis ≤ 640 et ≤ 380. Vérifie si la classe ou le composant existe déjà. *Terminé quand* tu peux citer les tokens, classes, données et états réels concernés.
2. **Choisir la référence.** Utilise la table ci-dessous. Pour une refonte d'écran ou de section, ouvre aussi la planche `runs/2026-12-20-portfolio-design-reference/visual-reference.html` (maquettes HTML, pas des captures).
3. **Réutiliser avant d'ajouter.** Étends les classes et composants existants. Pas de framework CSS, de nouvelle police, de bibliothèque d'icônes ni de fichier de styles parallèle. Toute nouvelle règle CSS va dans `src/index.css`. Les classes utilisées dans le JSX mais absentes du CSS (liste vivante dans `references/components.md`) se définissent dans `index.css` à partir des tokens, pas en style inline.
4. **Implémenter par petits lots.** Un lot = un objectif visible et ses états. Garde la structure et les invariants de `references/data-states.md`. Ne mélange pas refonte visuelle et changement de logique produit sans demande explicite.
5. **Vérifier.** Lance `npm run lint` et `npm run build` (commandes complètes dans `references/verification.md`). Contrôle visuellement 1440, 1024, 640 et 375 px, dans les deux thèmes et les deux langues, clavier seul, `prefers-reduced-motion`. Rapporte les preuves.

## Garde-fous

- **Couleurs** : uniquement les custom properties de `src/index.css`. Les gradients `cover-*` des couvertures projets et les petites couleurs sémantiques des maquettes de couverture sont des exceptions cadrées, pas des tokens d'interface. Interdiction de code couleur en dur dans une nouvelle règle d'interface.
- **Typographie** : deux rôles. Clash Display pour les titres et la marque ; Inter pour le texte, les contrôles et les métadonnées. Liste fermée d'exceptions dans `references/design-direction.md`.
- **Rayons** : `--radius` 24 px, `--radius-sm` 14 px, `--radius-full` pour les pilules. Pas de rayon inventé.
- **Thèmes** : tout nouvel élément marche en clair et en sombre via les variables. La navbar, les cartes témoignages et la pastille de disponibilité sont volontairement sombres ou contrastées dans les deux thèmes.
- **Bilinguisme** : aucun texte visible en dur. Utilise `const { lang } = useLang()` et `t(fr, en, lang)` pour les libellés, `alt`, `aria-label`, placeholders et messages d'état.
- **Assets** : en JS/TSX, référence `public/` avec `import.meta.env.BASE_URL`. Dans `index.css` et `index.html`, Vite préfixe `/portfolio/` au build, mais préfère `BASE_URL` pour tout chemin construit dynamiquement.
- **Mouvement** : transitions courtes déclenchées par l'action ou l'entrée dans le viewport. Pas de nouvelle boucle infinie ni d'animation décorative continue. `framer-motion` ignore la règle CSS `prefers-reduced-motion` : pour tout nouveau mouvement, utilise `useReducedMotion()` ou `MotionConfig reducedMotion="user"`.
- **Accessibilité** : cible tactile ≥ 44 px, `:focus-visible` visible, contraste AA (4,5:1 pour le texte normal), `aria-expanded` sur le menu, `aria-live` sur les retours de formulaire, Échap pour fermer les couches. Voir `references/ux-patterns.md`.
- **Contenu honnête** : ne pas inventer de chiffre, de note, de témoignage, de nom de client ni de lien. Les statistiques et témoignages actuels ne sont pas sourcés : ne pas les étendre, et demander une source à Abdu avant de les modifier.
- **Périmètre** : ne pas modifier `README.md`, `AGENTS.md`, les skills installés ni les données de projets sans demande. Ne pas formater, supprimer ni committer les modifications hors périmètre déjà présentes dans le working tree.

## Table des références

| Tâche | À lire |
| --- | --- |
| Direction, ton, hiérarchie, typographie, couleur, anti-slop, gate de livraison | `references/design-direction.md` |
| Tokens exacts, échelles, polices chargées, breakpoints, contrastes mesurés, thème et i18n | `references/design-system.md` |
| Inventaire des composants, classes manquantes, maquettes de couverture, ajouter une section ou un projet | `references/components.md` |
| Tâches utilisateur, problèmes UX connus, blueprints action-first, tests | `references/ux-patterns.md` |
| Recettes d'animation, durées, easing, mouvement réduit | `references/motion.md` |
| Données, API GitHub, recherche, formulaire, états, i18n | `references/data-states.md` |
| Commandes, checklist de vérification, preuves à rapporter | `references/verification.md` |
| Planche visuelle de référence (HTML autonome, thèmes clair/sombre) | `runs/2026-12-20-portfolio-design-reference/visual-reference.html` |
| Prompts de test du skill | `evals/evals.json` |

## Pièges qui coûtent cher

- **Classes utilisées mais absentes du CSS** (constat 2026-12-20, vérifier avant de coder car le CSS évolue) : `.btn`, `.btn-primary`, `.btn-secondary`, `.tag-chip`, `.section-header`, `.section-tag`, `.section-title`, `.section-subtitle`, `.readme-heading`, `.readme-paragraph`, `.readme-list`, `.inline-code`, `.majd-card-info`, `.hero-bottom-right-group`, `.hey-col-left`, `.hey-col-right`, `.arrow-icon`, `.slash`. Sans règles, les boutons de contact, de modale et les tags sont du texte ou des contrôles sans affordance. Les définir dans `index.css` avec les tokens (jamais en style inline).
- **Services en double** : `Services.tsx` définit son propre tableau `serviceItems`, alors que `src/data/projects.ts` exporte `services` (non importé). Avant d'éditer les services, choisir une source unique et garder `useLang()`.
- **Poids de police non chargés** : `index.html` charge Clash Display en 400, 500, 600 et 700 ; le CSS demande 900 (`.hero-giant-title`) et 800 (`.about-stat-number`), donc graisse synthétisée. Ne pas ajouter d'autres poids non chargés.
- **Cartes témoignages** : toujours sombres dans les deux thèmes, avec notes « 5.0 ★★★★★ » et noms de clients sans source. Ne pas réutiliser ce bloc comme preuve sociale ni ajouter de témoignage inventé.
- **Fausses affordances** : la carte portrait du hero a `cursor: pointer` et un hover sans action ; les couvertures de projets sans URL utilisent `<div onClick>` et le titre `<h3 onClick>`, inaccessibles au clavier ; le badge `⌘K` de la recherche n'a aucun raccourci branché. Corriger ou retirer l'affordance.
- **Boucles infinies** : l'étoile et l'éclair du hero (framer-motion) et le point de statut (ping CSS) tournent en continu. La règle `prefers-reduced-motion` de `index.css` n'arrête que les animations CSS, pas celles de framer-motion.
- **Icônes** : SVG inline dans `src/components/Icons.tsx` (trait 2 à 2,5 ; tailles 12 à 20). Ne pas introduire de bibliothèque ni d'emoji. Les emojis présents dans `Projects.tsx` et la loupe du champ de recherche sont legacy, à ne pas étendre.

## Definition of done

- [ ] Les tokens, classes et données utilisés existent réellement (relus dans `src/index.css` et `src/data/projects.ts`).
- [ ] Aucune couleur, police ou taille codée en dur hors des exceptions cadrées.
- [ ] Tout texte visible, `alt` et `aria-label` passe par `t(fr, en, lang)`.
- [ ] Les thèmes clair et sombre, les deux langues et les états concernés sont vérifiés.
- [ ] 1440, 1024, 640 et 375 px : aucun débordement horizontal ; texte lisible ; cibles ≥ 44 px.
- [ ] Clavier seul : ordre de tabulation logique, focus visible, Échap ferme la modale et le menu.
- [ ] `prefers-reduced-motion` : les nouveaux mouvements sont neutralisés.
- [ ] `npm run lint` et `npm run build` passent (ou l'absence de `node_modules` est signalée honnêtement).
- [ ] La réponse finale liste les fichiers modifiés, les décisions, les commandes et résultats, et les points non vérifiables visuellement.
