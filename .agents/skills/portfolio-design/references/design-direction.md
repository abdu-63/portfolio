# Direction visuelle : éditorial papier et obsidienne

Source de vérité : `src/index.css`, `index.html`, `src/components/*` et `src/data/projects.ts`. Les valeurs exactes (tailles, couleurs, rayons, polices chargées) vivent dans `design-system.md` ; ce document fixe le goût, les rôles et les interdits.

## 1. Vision, référence et test de marque

Un portfolio de développeur qui se lit comme une revue imprimée passée au canvas Framer : très grands titres sans empattement, beaucoup d'air, un fond papier chaud le jour, obsidienne la nuit, un grain fin, des couvertures de projets qui ressemblent à des captures d'écran miniatures.

- **Référence déclarée dans le code** : `src/index.css` ligne 2, « 1:1 MAJD FRAMER PORTFOLIO COMPLETE DESIGN SYSTEM ». Aucune URL ni capture de Majd n'est archivée dans le dépôt : ce skill s'appuie sur les valeurs mesurées dans le code, pas sur une reproduction externe.
- **Écart documentaire assumé** : `README.md` et `AGENTS.md` décrivent un design « inspiré d'Apple » (glassmorphism). Le CSS réel produit autre chose : papier/obsidienne, typo éditoriale géante, maquettes encadrées, sections sans cadre. Le CSS gagne. Ne pas « corriger » le visuel vers Apple au nom du README.
- **Test de marque** : si on remplace le nom « Abdu » et la photo, le site reste reconnaissable par (1) le canvas papier/obsidienne grainé, (2) le titre hero en capitales géantes Clash Display sur une carte portrait noir et blanc, (3) les couvertures projets en dégradé sombre avec fenêtre ou téléphone factice, (4) la navbar pilule noire centrée en haut.

**Design Read (dials)** : `Reading this as: single-page developer portfolio for clients and recruiters, editorial Framer-canvas style, dial ENERGY 3 / RHYTHM 3 / MOTION 2.`

- **ENERGY 3** : le hero doit frapper par l'échelle typographique, pas par de la couleur.
- **RHYTHM 3** : chaque section change de composition (scène, lignes, grille de cartes, canvas sans cadre, grille sombre).
- **MOTION 2 (cible)** : entrées et transitions utiles ; les boucles infinies existantes (étoile, éclair, point de statut) sont une dette à retirer quand on touche la zone, pas un modèle à répliquer.

## 2. Principes

1. **Le canvas d'abord, les cartes ensuite.** Les sections À propos et Contact vivent directement sur le fond, séparées par un filet de 1 px (`border-top`). Les cartes sont réservées aux objets qui en méritent : couvertures projets, dépôts GitHub, témoignages.
2. **Le titre porte l'écran.** La hiérarchie vient de l'échelle (Clash Display jusqu'à 10,8 rem), de l'espace et du contraste, pas d'ornements. Le hero est un acte typographique.
3. **Papier chaud, obsidienne, zéro accent coloré d'interface.** En clair, `--accent` et `--pill-bg` sont noirs ; en sombre, blancs. La couleur arrive par les couvertures projets et les petites couleurs sémantiques (statut vert, badge privé rose, erreurs rouges).
4. **Deux polices, rôles étanches.** Clash Display signe les titres, les grands chiffres et la marque. Inter porte tout ce qui se lit de près : paragraphes, métadonnées, contrôles, champs, tags, toasts.
5. **Une couverture raconte le projet.** Chaque projet mis en avant a un dégradé sombre propre et une maquette miniature (fenêtre macOS, téléphone, navigateur, éditorial). Pas d'illustration de stock, pas d'icône décorative géante.
6. **Relief et verre sont dosés.** Ombre réservée aux surfaces qui se détachent réellement (navbar flottante, couverture, modale, toast, dropdown). Pas de bordure + ombre + verre + glow empilés sur un même bloc. Plafond cible : le verre sur 1 à 2 surfaces flottantes.
7. **Chaque section a sa composition.** Hero scène centrée, Services en lignes, Réalisations en grille de cartes + canvas GitHub, Témoignages en grille sombre, À propos et Contact en deux colonnes sans cadre. On ne duplique pas le même gabarit partout.
8. **Le mouvement accompagne, l'action reste claire.** Une animation ne cache jamais une action et ne tourne pas en boucle sans déclencheur.

## 3. Composition, surfaces et états

- **Largeurs** : sections `max-width: 1200px`, hero `1240px`, marges latérales 24 px (20 px ≤ 1024, 16 px ≤ 640).
- **Rythme vertical** : padding haut 120 px (80 px ≤ 1024, 56 px ≤ 640) ; intertitres 40 px ; la section Hey et les blocs canvas ajoutent 100 px de marge et 60 à 80 px de padding avec un filet supérieur.
- **Formes** : `--radius` 24 px (couvertures, portrait, cartes témoignages, modale), `--radius-sm` 14 px (carte dépôt, champs, textarea), `--radius-full` pour les pilules et le champ de recherche. Détail exact dans `design-system.md`.
- **Surface** : fond `--bg`, surfaces `--bg-card`, survol `--bg-card-hover`, champs et zones douces `--bg-soft`. Bordures `--border` et `--border-strong`.
- **États** :
  - **Vide** : phrase simple centrée sur le canvas, sans carte, sans encadré. Le message existe déjà pour la recherche sans résultat.
  - **Chargement** : texte de chargement dans la section, sans squelette décoratif. Si un indicateur est ajouté, rester sobre et annoncer avec `role="status"`.
  - **Erreur** : message compréhensible + action de reprise (réessayer pour GitHub ; email direct pour le contact). Aujourd'hui l'erreur GitHub n'a pas de bouton de reprise : en ajouter un si on retouche la zone.
  - **Succès** : confirmation inline dans le formulaire, pas une alerte globale.
  - **Désactivé** : opacité ou couleur `--text-subtle`, `cursor: not-allowed`, `aria-busy` pendant l'envoi.
- **Interdit** : carte dans une carte, triple effet bordure + ombre + verre + glow, pilule sur tous les blocs.

## 4. Couleur

- **Palette minimale** : un neutre papier/obsidienne, une surface, une encre, un accent noir/blanc. Pas de bleu-vert « SaaS », pas de dégradé d'interface, pas de halo.
- **Accent** : `--accent` (noir en clair, blanc en sombre) sert aux focus de champs, aux toasts, aux boutons primaires à venir. Il ne colore pas les titres, les icônes ou les bordures en masse.
- **Sémantique** : `--pulse-green` (#10b981) pour la disponibilité et les succès, rose `rgba(225, 29, 72, 0.88)` pour le badge « Projet Privé », rouge `#ef4444` pour l'erreur de formulaire, ambre `#fbbf24` pour les étoiles legacy. Ces valeurs sont des exceptions, pas des tokens à étendre.
- **Contraste** : les ratios mesurés sont dans `design-system.md`. Deux combinaisons échouent AA pour du texte normal en sombre : `--text-subtle` sur `--bg-card` (4,18:1) et sur `--bg-soft` (3,94:1). Utiliser `--text-muted` ou éclaircir le token avant d'ajouter du texte fin sur ces surfaces. Ne jamais porter une information par la couleur seule.
- **Couleurs des couvertures** : chaque projet a son dégradé dans `src/index.css` (`cover-*`) et ses petites couleurs de maquette dans `Projects.tsx`. Voir `components.md`.

## 5. Typographie à deux rôles

- **Display / marque : Clash Display** (Fontshare, chargée en 400, 500, 600, 700). Sert aux titres d'écran et de section, au hero, aux déclarations, aux grands chiffres, aux noms de projets et de dépôts.
  - Seuil courant : titres à partir de 1,35 rem (21,6 px), poids 600 ou 700, tracking négatif (`-0.02em` à `-0.04em`), interligne serré (0,85 à 1,3).
  - Poids 900 et 800 demandés par le CSS actuel ne sont pas chargés : graisse synthétisée. Pour une nouvelle règle, rester sur 400 à 700.
- **Texte courant / UI : Inter** (Google Fonts, 300 à 800). Sert aux paragraphes, métadonnées, boutons, liens de navigation, champs, labels, tags, badges, toasts, corps des modales. Poids 400 à 700, tailles 0,72 à 1,15 rem, interligne 1.55 à 1.65.
- **Mono** : `--font-mono` (pile système) réservé à l'email direct, au badge clavier `⌘K` et au titre de fenêtre des maquettes.
- **Exceptions signature (liste fermée)** : ces éléments gardent Clash Display sous 1,35 rem et ne doivent pas servir de prétexte pour étendre la display au corps de texte :
  1. `.navbar-brand-title` (wordmark « Abdu »)
  2. `.hero-tag-right` (tagline `/ CRÉATEUR DEPUIS 2025`)
  3. `.majd-project-title` (nom du projet)
  4. `.repo-item-name` (nom du dépôt)
  5. `.testimonial-name` (nom attribué dans une carte témoignage)
  6. `.about-stack-label` (intitulé de groupe de compétences)
  7. `.markdown-body h3` (sous-titre de fiche projet en modale)
- **Interdits** : Clash Display pour un paragraphe ou un message d'état ; Inter pour le hero ; une troisième famille display ; poids non chargés.

## 6. Icônes, badges, médias, copie

- **Icônes** : SVG inline dans `src/components/Icons.tsx`, trait 2 (2,5 pour Check), tailles 12 à 20, couleur `currentColor`. Une icône doit être pertinente (cadenas pour privé, globe pour la langue, lune/soleil pour le thème). Pas de nouvelle bibliothèque, pas d'emoji ajouté.
- **Badges** : seulement pour un état réel. Le badge « Projet Privé » avec cadenas est fonctionnel. Les tags de technologies sur les couvertures sont informatifs. Pas de badge marketing, pas de pastille « disponible » décorative.
- **Médias** : portrait réel `public/photo-de-profil.jpg` en noir et blanc (`grayscale(100%) contrast(1.15)`), étoile et éclair 3D `public/3d-star.png` et `public/3d-bolt.png` comme accents du hero, grain `public/grain.png` en surimpression à 4 %. Les maquettes de couverture sont des reconstitutions CSS, pas des captures : ne pas prétendre le contraire.
- **Copie** : français et anglais via `t(fr, en, lang)`. Verbes d'action précis (« Découvrir mes réalisations », « Voir tous les repos », « Envoyer le message », « Copier »). Phrases courtes. Pas de tiret cadratin (`—`) dans le texte produit par l'agent (règle antislop R-02) ; utiliser virgule, deux-points ou parenthèses. Typographie française : espace avant `!`, `?`, `:` et `;`. Pas de superlatif, pas de chiffre inventé, pas de témoignage inventé.

## 7. Mouvement

Règles et recettes dans `motion.md`. Essentiel : entrées `framer-motion` de 0,5 à 0,8 s sur opacité et translation, easing `[0.16, 1, 0.3, 1]` (aligné sur `--ease`), hovers CSS de 0,2 à 0,35 s. Pas de nouvelle boucle infinie, pas d'animation décorative sur chaque bloc. `prefers-reduced-motion` doit neutraliser les animations CSS **et** les mouvements framer-motion (utiliser `useReducedMotion` ou `MotionConfig reducedMotion="user"`).

## 8. Tableau anti-slop adapté au portfolio

| Pattern | Pourquoi c'est du slop ici | À faire |
| --- | --- | --- |
| Boucles infinies (étoile, éclair, point ping) | Volent l'attention en continu et fatiguent ; la règle reduced-motion ne les arrête pas | Retirer ou geler au repos lors d'une édition de la zone ; ne pas en ajouter |
| Verre partout (navbar + témoignages + pastille + maquettes) | Dose de glassmorphism dépassée, tout flotte | Garder le verre pour la navbar et la modale ; aplatir les témoignages lors d'une refonte |
| Emojis dans l'interface (🔍, 💬, ✨, 🚨, 📍) | Vocabulaire générique, dépendant de l'OS | Remplacer par un SVG pertinent ou retirer ; aucune nouvelle occurrence |
| Flèche `↗` sur tous les boutons | Devient décorative quand tout en porte une | La garder pour les liens externes réels, l'enlever des actions internes |
| Chiffres et témoignages non sourcés | « 6+ », « 10+ », notes 5.0 et clients attribués sans preuve | Calculer depuis les données ou retirer ; demander une source à Abdu avant de modifier |
| Gradients d'interface et glow | Aucun rôle de hiérarchie, casse l'identité papier/obsidienne | Dégradés réservés aux couvertures projets ; aucun glow |
| Cartes dans cartes, bordure + ombre + verre | Réduit le contraste de surfaces et alourdit | Surface plate sur le canvas, élévation seulement quand un élément flotte |
| Pilules partout | Efface la différence entre bouton, champ, carte | `--radius-full` pour navbar, CTA, recherche, badges ; 24/14 pour le reste |
| Fade-up sur chaque bloc | Le mouvement devient du papier peint | Réserver aux sections clés ; pas de nouveau stagger décoratif |
| Majuscules espacées pour tout label | Effet « template tech » | Réservé à la tagline hero, aux labels de stack et aux stats existants |
| Faux contrôles (portrait cliquable, `⌘K`, hover sur lignes) | Promesse d'action sans action | Soit une action réelle et accessible, soit retirer pointer, hover et badge |
| Écran heureux seulement | Les états réels (vide, chargement, erreur) cassent l'illusion | Prévoir et vérifier chaque état |

## 9. Gate de livraison

Répondre oui ou non à chaque question avant de rendre :

- [ ] Le canvas papier/obsidienne et la typographie géante restent l'identité dominante (test de marque réussi) ?
- [ ] Les couleurs viennent des variables CSS, hors exceptions cadrées ?
- [ ] La typographie respecte les deux rôles et la liste fermée d'exceptions ?
- [ ] Aucune carte décorative ajoutée ; surfaces plates par défaut ?
- [ ] Le verre, l'ombre et les rayons restent dans leur plafond ?
- [ ] Aucune boucle infinie, aucun glow, aucun emoji, aucune flèche décorative ajoutés ?
- [ ] Tous les textes, y compris `alt` et `aria-label`, passent par `t(fr, en, lang)` ?
- [ ] Les états vide, chargement, erreur et succès sont couverts quand la zone en a besoin ?
- [ ] Les deux thèmes et les largeurs 1440 / 1024 / 640 / 375 px sont vérifiés sans débordement ?
- [ ] Le clavier, le focus visible et les cibles ≥ 44 px sont vérifiés ?
- [ ] `prefers-reduced-motion` neutralise le mouvement introduit ?
- [ ] Aucun chiffre, témoignage ou lien inventé ou étendu sans source ?
- [ ] Les modifications restent dans le périmètre et les fichiers hors périmètre n'ont pas été touchés ?
