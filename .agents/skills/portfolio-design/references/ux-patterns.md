# UX : tâches, problèmes connus et blueprints

Source : lecture du code le 2026-12-20 (`src/components/*`, `src/index.css`, `src/data/projects.ts`). Les problèmes listés sont vérifiés dans le code ; les tests utilisateurs restent à jouer. Ne pas ajouter de friction inventée.

## 1. Modèle de tâche par écran

| Écran / zone | Utilisateur et contexte | Tâche principale | Action principale | Ordre de lecture cible | Critère de test |
| --- | --- | --- | --- | --- | --- |
| Hero (`#top`) | Recruteur ou client pressé, mobile ou desktop | Comprendre qui est Abdu et ce qu'il fait en moins de 5 s | « Découvrir mes réalisations » (vers `#projects`) ; contact accessible via le menu | Rôle lisible → identité (portrait) → preuve courte → CTA | 3 personnes sur 3 disent le rôle et montrent le CTA |
| Services (`#services`) | Prospect qui cherche une compétence | Identifier l'offre correspondant à son besoin | Lecture des 4 lignes ; le CTA de contact est plus bas | Titre de section → lignes service → tags | Une personne non experte associe « app mobile », « web », « desktop » à une ligne |
| Projets (`#projects`) | Recruteur ou client | Voir un projet représentatif et ouvrir sa démo, son dépôt ou sa fiche | Couverture ou titre du projet ; bouton « Détails du projet → » pour les fiches privées | Grille de projets → titre/description → ouverture ; dépôts publics plus bas | Premier tap réussi sur une carte pour ouvrir le bon projet |
| Dépôts GitHub (`#projects`, bloc canvas) | Développeur curieux | Filtrer les dépôts publics | Champ de recherche | Titre → champ → grille → carte dépôt | 3 personnes sur 3 trouvent le champ et filtrent |
| Témoignages (`#testimonials`) | Client | Lire un retour | Aucune action (lecture) | Titre → citations | Le contenu ne promet pas de contrôle cliquable |
| À propos (`#about`) | Recruteur | Vérifier le parcours, la disponibilité et la stack | Aucune action directe (lecture) | Statut → déclaration → chiffres → principes → stack | Le statut de disponibilité et la localisation sont lus sans hésitation |
| Contact (`#contact`) | Client avec un projet | Envoyer un message ou copier l'email | Formulaire ou email direct | Lead → email direct + CTA → formulaire → confirmation | Premier tap sur le champ nom ou le bouton d'envoi ; succès/erreur visibles |
| Menu navbar (toutes pages) | Tous | Naviguer vers une section ou changer langue/thème | Bouton `•••` puis lien ou toggle | Ouvrir → choisir la section ou le réglage | Le menu s'ouvre, se ferme et tous les liens mènent à une section existante |

## 2. Registre des problèmes connus

| ID | Source et date | Statut | Constat | Causes probables | Direction de correction | Test et critère | Invariants |
| --- | --- | --- | --- | --- | --- | --- | --- |
| UX-01 | Audit code 2026-12-20 | Confirmé | Boutons d'action et tags sans styles : `.btn`, `.btn-primary`, `.btn-secondary`, `.tag-chip` utilisés dans `Contact.tsx` et `Projects.tsx` mais absents de `src/index.css`. Le bouton « Envoyer le message » ressemble à du texte, le feedback de copie et les tags sont nus. | Règles CSS absentes ou perdues lors d'une refonte antérieure | Définir les classes dans `index.css` avec les tokens (voir `components.md` §3), hauteur ≥ 44 px, état hover/focus/disabled | Premier tap sur « Envoyer le message » : 3/3 le désignent comme le bouton d'envoi ; contraste AA | Structure du formulaire, labels, i18n |
| UX-02 | Audit code 2026-12-20 | Confirmé | Cibles sous 44 px : `.navbar-menu-btn` 36 × 36 px, `.action-btn` hauteur 34 px, `.modal-close` 36 × 36 px, `.search-clear-btn` padding 4 px, lien navbar sans zone dédiée. | Dimensions visuelles reprises sans agrandir la zone tactile | Porter la cible à ≥ 44 px (padding, `min-width/min-height` ou pseudo-élément) sans forcément agrandir le visuel | Mesure dans l'inspecteur ≥ 44 px sur chaque contrôle ; test au doigt mobile | Apparence compacte de la pilule, position du bouton dans la modale |
| UX-03 | Audit code 2026-12-20 | Confirmé | Menu navbar sans `aria-expanded` ni `aria-controls`, pas de fermeture au clic extérieur ni à Échap ; libellés du bouton thème (« Dark »/« Light ») codés en dur en anglais. | Prototype rapide, accessibilité non traitée | Ajouter `aria-expanded`, `aria-controls`, fermeture Échap + clic extérieur + retour du focus, libellés thème via `t()` | Navigation clavier seule : Tab jusqu'au bouton, Entrée ouvre, Échap ferme, focus revient ; lecteur d'écran annonce l'état | Position fixe et animation du dropdown |
| UX-04 | Audit code 2026-12-20 | Confirmé | Le badge `⌘K` du champ de recherche n'a aucun raccourci associé ; `clear` n'a pas d'`aria-label` ; le focus de `.search-input` supprime l'outline et le remplace par un halo très discret. | Effet de style copié sans logique, focus non testé au clavier | Soit brancher `keydown` (Meta/Ctrl + K → focus du champ, `preventDefault`), soit retirer le badge ; ajouter `aria-label` au bouton clear ; renforcer `:focus-visible` | Tester Meta+K et Ctrl+K ; Tab vers la recherche ; contour de focus visible sur fond clair et sombre | Filtrage en direct inchangé |
| UX-05 | Audit code 2026-12-20 | Confirmé | Couvertures sans URL et titres de projets sont des `<div onClick>` / `<h3 onClick>` ; le bouton de fiche est un `.btn` non stylé. Un utilisateur clavier ne peut pas ouvrir la fiche d'un projet privé. | Carte pensée pour la souris uniquement | Utiliser un vrai `<button type="button">` (ou `<a>` si URL) pour la couverture et le titre, avec `aria-label` « Ouvrir les détails de X » ; garder le bouton visible | Tab jusqu'à la carte, Entrée ouvre la modale ; focus visible ; Échap ferme | Ouverture au clic souris, ouverture des liens externes dans un nouvel onglet |
| UX-06 | Audit code 2026-12-20 | Confirmé | Modale : `role="dialog"`, `aria-modal` et Échap présents (dans `Projects.tsx`), mais pas de piège de focus, pas de focus initial, pas de retour du focus au déclencheur, bouton fermer à 36 px. | Accessibilité partielle | Au montage, focus sur le bouton fermer ou le titre ; piéger Tab dans la modale ; restaurer le focus à la fermeture ; agrandir la cible ; ajouter `aria-live` si contenu chargé | Parcours clavier complet : ouvrir, Tab ne sort pas, Échap ferme, focus revient sur la carte | Verrouillage du scroll, fermeture par clic sur le fond |
| UX-07 | Audit code 2026-12-20 | Confirmé | Affordances mortes : `.hero-portrait-card` a `cursor: pointer` et un `whileHover` sans action ; les lignes de service ont un hover de décalage sans clic ; les cartes témoignages ont un hover `y: -8, scale: 1.02` sans action. | Styles de survol décoratifs | Retirer `cursor: pointer` et le hover inutile, ou donner une action réelle (par exemple agrandir la photo ?) seulement si elle est demandée | Test premier tap sur le portrait : aucune promesse d'action | Mise en page et animations d'entrée |
| UX-08 | Mesure contraste 2026-12-20 | Confirmé | En thème sombre, `--text-subtle` (#777788) sur `--bg-card` (#141418) = 4,18:1 et sur `--bg-soft` (#1a1a20) = 3,94:1, sous AA 4,5:1 pour du texte normal (métadonnées dépôts, labels stats, footer, kbd). | Token pensé pour le fond `--bg`, réutilisé sur surfaces plus claires | Éclaircir `--text-subtle` en sombre ou basculer ces éléments sur `--text-muted` (#9999a6) | Vérifier chaque paire avec un contrasteur ; viser ≥ 4,5:1 | Hiérarchie visuelle muted vs subtle |
| UX-09 | Audit code 2026-12-20 | Confirmé | Formulaire de contact : succès et erreur ne sont pas dans une zone `aria-live` ; le succès disparaît après 5 s ; le bouton copie n'a pas de `try/catch` ; le toast de copie contient une faute (« Adresse email copieuse dans le presse-papier ! »). | Feedback visuel seulement | Ajouter `role="status"` / `aria-live="polite"` (erreur : `role="alert"`), garder la confirmation jusqu'à la prochaine action ou assez longtemps, gérer l'échec du presse-papiers, corriger la copie | Soumettre vide (validation native), soumettre valide (message lu), couper le réseau (erreur visible), refuser le presse-papiers (message) | Envoi réel Web3Forms, email direct de secours |
| UX-10 | Audit code 2026-12-20 | Confirmé | Contenu non sourcé : bande de stats codée en dur (`6+`, `10+`, `3`) sans lien avec les données ; témoignages avec note `5.0 ★★★★★`, noms de clients et citations sans source. | Contenu de démonstration laissé en place | Calculer les compteurs depuis `featuredProjects` / les dépôts quand c'est possible, sinon retirer ; demander à Abdu des citations réelles ou masquer les notes | Chaque chiffre est vérifiable dans les données ; aucune note inventée | Mise en page de la bande de stats et des cartes |
| UX-11 | Audit code 2026-12-20 | Confirmé | Textes non traduits : footer entièrement en anglais, libellés du bouton thème en anglais (texte visible, donc lu, mais jamais traduit) ; sur-titres et messages d'état doivent être vérifiés un par un. | Chaînes oubliées hors `t()` | Passer chaque chaîne visible par `t(fr, en, lang)` | Basculer FR → EN : aucune phrase reste en français ou anglais de façon incohérente | Persistance `localStorage["lang"]` |
| UX-12 | Audit code 2026-12-20 | Confirmé | Deux sources pour les services : `services` dans `src/data/projects.ts` (non importé) et `serviceItems` dans `Services.tsx` avec des libellés différents. | Duplication lors d'une itération | Choisir une source unique (le tableau exporté ou le composant) et supprimer l'autre | Un seul endroit à modifier pour changer une offre | Contenu et ordre des 4 services |
| UX-13 | Audit code 2026-12-20 | Confirmé | `prefers-reduced-motion` neutralise les animations CSS mais pas les animations framer-motion (étoile, éclair, manifesto, entrées, modale) : `MotionConfig` et `useReducedMotion` ne sont utilisés nulle part. | Règle CSS uniquement | Envelopper l'app ou les composants concernés avec `MotionConfig reducedMotion="user"` et couper les boucles infinies | Émuler `prefers-reduced-motion: reduce` : l'étoile et l'éclair ne bougent plus, les entrées sont instantanées | Mouvement normal sans préférence |
| UX-14 | Audit code 2026-12-20 | Confirmé | Le bloc dépôts en erreur affiche un texte sans action de reprise ; l'état chargement est un simple paragraphe (`.section-subtitle` non stylé). | États minimaux | Ajouter un bouton « Réessayer » qui relance le fetch et des styles d'état lisibles, sans carte | Simuler une erreur réseau : message + bouton fonctionnel | Filtrage et déduplication |

## 3. Blueprints action-first

### Projets et fiche projet (modale)
1. **Grille** : chaque carte est une cible unique et claire (couverture + titre forment la même action). L'URL externe ouvre un onglet ; sinon elle ouvre la modale. Un `<button>` ou `<a>` porte l'action, pas un `<div>` cliquable.
2. **Hiérarchie de carte** : couverture (preuve visuelle) → nom du projet → description courte → action secondaire « Détails du projet » quand une fiche existe. Les tags restent sur la couverture, limités à 3.
3. **Modale** : titre et tags en tête, fermeture immédiate visible (cible ≥ 44 px), contenu de fiche lisible (titres de section, listes, code inline), puis actions réelles (site, GitHub, fermer). Échap ferme, le focus est piégé puis restitué.
4. **Dépôts** : le champ de recherche est l'action principale de la zone ; le badge `⌘K` n'existe que si le raccourci fonctionne. Les états chargement, erreur (avec reprise), vide et résultats sont explicites.

### Contact
1. **Message entrant** : le formulaire est directement sur le canvas, sans carte intermédiaire ; chaque champ a un label visible et une erreur native claire.
2. **Action principale** : le bouton d'envoi a une affordance pleine (pilule sombre, ≥ 44 px, état désactivé pendant l'envoi).
3. **Secours** : l'email direct copiable et le lien `mailto:` restent visibles à côté, sans concurrencer le formulaire.
4. **Feedback** : succès et erreur sont annoncés (`aria-live`), persistants assez longtemps pour être lus, et le bouton redevient actif.

### Accueil (hero)
1. **Premier écran** : rôle lisible (« SOFTWARE ENGINEER »), identité (portrait), année et tagline. Le contenu reste dans la largeur, même à 320 px.
2. **Action** : le CTA « Découvrir mes réalisations » est visible dès la section Hey ; le menu donne accès au contact.
3. **Calme** : aucune boucle décorative nécessaire ; les accents 3D restent statiques si le mouvement est réduit.

## 4. Checklist heuristique

- [ ] Affordance visible au repos : un bouton ressemble à un bouton, un lien à un lien (corriger UX-01 d'abord).
- [ ] Actions distinctes : deux actions ne partagent pas la même surface sans frontière ; cibles ≥ 44 px.
- [ ] Tâche d'abord : le CTA principal du hero et le formulaire de contact sont atteignables sans chercher.
- [ ] Reconnaissance plutôt que mémoire : le menu est étiqueté, les états d'ouverture sont visibles (`aria-expanded`).
- [ ] Feedback : pression, chargement, succès et erreur perceptibles et annoncés.
- [ ] Cohérence : mêmes libellés et icônes entre FR et EN, aucun texte en dur.
- [ ] Accessibilité : contrastes AA (corriger UX-08), focus visible, clavier complet, cibles tactiles.
- [ ] Résilience : chargement, erreur, vide, réseau coupé, titres longs, noms de dépôts longs.
- [ ] Mouvement : `prefers-reduced-motion` respecté aussi côté framer-motion.
- [ ] Mesure : tests 5 s et premier tap rejoués après correction avec 3 personnes non expertes.

## 5. Protocole de test rapide

1. Montrer la page à 3 personnes non expertes, sur mobile et desktop.
2. Poser sans guider : « Qui est cette personne et que fait-elle ? », « Montre-moi où tu tapes pour voir ses projets », « Comment le contacter ? », « Où tapes-tu pour filtrer ses dépôts ? ».
3. Noter le premier tap, les hésitations, les erreurs de cible et le temps jusqu'à l'action.
4. Rejouer après correction et consigner la date et le résultat. Une correction sans re-test n'est pas close.
