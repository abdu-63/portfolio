# Données, i18n et états

Source : `src/data/projects.ts`, `src/i18n.tsx`, `src/theme.tsx`, `src/components/Projects.tsx`, `src/components/Contact.tsx`, `src/components/About.tsx`. Les types et valeurs exacts vivent dans le code ; ce document fixe les règles à préserver.

## 1. Modèle de données (`src/data/projects.ts`)

- **`profile`** : `name`, `email`, `avatar` (`${import.meta.env.BASE_URL}photo-de-profil.jpg`), `role.fr/en`, `tagline.fr/en`, `location` (« Lyon, France », non traduit), `availability.fr/en`.
- **`featuredProjects: FeaturedProject[]`** : liste manuelle des projets mis en avant. Champs : `name`, `repo` (nom exact du dépôt GitHub), `description.fr/en`, `tags`, `github?`, `live?`, `isPrivate?`, `readme?.fr/en`. Chaque fiche privée embarque un markdown allégé dans `readme`.
- **`githubUsername = "abdu-63"`**.
- **`excludedRepos`** : noms de dépôts GitHub publics à ne pas afficher dans la liste dynamique (projets déjà en avant, anciens dépôts, doublons). La comparaison est sensible à la casse et au nom exact.
- **`services: Service[]`** : 4 prestations (`web-dev`, `mobile-dev`, `desktop-backend`, `ui-strategy`) avec `title.fr/en`, `description.fr/en`, `tags`, `icon`. **Non importé aujourd'hui** : `Services.tsx` entretient un tableau `serviceItems` parallèle. Ne pas ajouter une troisième liste.
- **Données locales aux composants** : `navLinks` (`Navbar.tsx`), `skillCategories` et `pillars` (`About.tsx`), `testimonialsData` (`Testimonials.tsx`), `serviceItems` (`Services.tsx`), `coverClassMap` et `languageColorMap` (`Projects.tsx`).

### Règles d'intégrité

- Le champ `repo` d'un projet mis en avant doit correspondre exactement au nom du dépôt GitHub, à la classe de couverture et aux clés de `coverClassMap` / `ProjectCoverMockup`.
- Ne pas passer d'URL inventée dans `github` ou `live`. `isPrivate` n'affiche le badge « Projet Privé » que si le projet n'est pas public.
- Les listes de projets et de compétences évoluent souvent : ne pas figer leur nombre dans de nouveaux textes, calculer depuis le tableau quand un compteur est nécessaire.

## 2. Flux GitHub (`Projects.tsx`)

- Au montage : `fetch("https://api.github.com/users/abdu-63/repos?per_page=100&sort=updated")` sans authentification (limite publique d'environ 60 requêtes par heure et par IP).
- Dédoublonnage : `featuredNames = new Set(featuredProjects.map((p) => p.repo))`, puis filtre `!fork`, `!featuredNames.has(name)`, `!excludedRepos.includes(name)`.
- Nettoyage StrictMode : drapeau `cancelled` dans `useEffect`, `return () => { cancelled = true; }`. Conserver ce motif pour toute nouvelle requête.
- **États de la zone dépôts** : `loading` (paragraphe « Chargement des dépôts GitHub… »), `error` (paragraphe d'erreur, sans bouton de reprise aujourd'hui), `filteredRepos.length === 0` (message vide « Aucun dépôt ne correspond à votre recherche. »), succès (grille de cartes). Tous les messages passent par `t(fr, en, lang)`.
- **Recherche** : filtre client en direct sur `name`, `description` et `language`, insensible à la casse. Bouton clear `✕`, badge `⌘K` décoratif (aucun raccourci branché, voir UX-04). Pas de debounce nécessaire (liste locale).
- **Couleurs de langage** : `languageColorMap` couvre TypeScript, JavaScript, Swift, Python, C, HTML, CSS, Rust ; repli `#888888` pour les autres (ex. Kotlin, Shell). Ce sont des couleurs de données, pas des tokens d'interface.
- **Carte dépôt** : titre, flèche, description (ou « Pas de description disponible. »), langage avec point coloré, label « GitHub ». Cible : conserve le lien externe `rel="noreferrer"`.

## 3. Fiches projets et modale

- `selectedProject` (état local) est ouvert par le bouton « Détails du projet », la couverture sans URL externe ou le titre cliquable. `FormattedReadme` rend le champ `readme[lang]`.
- Le parseur gère : `### ` (titre avec icône selon le mot-clé Présentation/Overview, Fonctionnalités/Features, Architecture/Tech Stack), lignes `- ` (indentation > 2 = niveau 2), `**gras**`, `` `code` ``, paragraphes. Il ne gère pas les tableaux, liens, images, `##`, blocs de code. Écrire les `readme` dans ce sous-ensemble.
- `useEffect` sur `selectedProject` : verrouille `document.body.style.overflow = "hidden"`, écoute `Escape` pour fermer, nettoie au démontage. Conserver ces invariants.
- La modale a `role="dialog"`, `aria-modal="true"`, `aria-labelledby="modal-title"` ; le bouton de fermeture a un `aria-label` bilingue.

## 4. Formulaire de contact (`Contact.tsx`)

- Champs contrôlés : `name`, `email`, `message` ; labels reliés par `htmlFor` (`contact-name`, `contact-email`, `contact-message`) ; attributs `required` et `type="email"`.
- Envoi : `POST https://api.web3forms.com/submit` avec une clé d'accès présente dans le source, `Content-Type: application/json`, `Accept: application/json`. Le champ `subject` inclut le nom ; `from_name` vaut « Portfolio Abdu ». Ne pas recopier la clé dans la documentation ; ne pas la déplacer sans accord.
- **États** : `isSubmitting` (bouton désactivé + libellé « Envoi en cours… »), `formSubmitted` (confirmation verte, réinitialisation du formulaire, disparaît après 5 s), `submitError` (message réseau ou réponse `success: false`, persiste jusqu'au prochain envoi). `copied` affiche le toast et le chip « Copié ! » pendant 2,5 s.
- Gestion d'erreur : `try/catch` autour du `fetch`, vérification `response.json().success`. Si le réseau échoue, message bilingue. Pas de `finally` qui masque une erreur.
- **À corriger lors d'une édition** (voir UX-09) : `aria-live` sur les messages, persistance suffisante du succès, gestion d'échec du presse-papiers, faute de frappe dans le toast français.

## 5. Thème, langue, i18n

- **Thème** : `localStorage["theme"]` (`"light"` | `"dark"`), défaut `matchMedia("(prefers-color-scheme: dark)")`, écriture dans `document.documentElement.dataset.theme`. Le CSS réagit à `:root[data-theme="dark"]`. Aucun flash n'est géré côté HTML : le thème est appliqué au premier effet React.
- **Langue** : `localStorage["lang"]` (`"fr"` | `"en"`), défaut `navigator.language.startsWith("fr")`. Helper `t(fr, en, lang)` : le premier argument est le français, le second l'anglais.
- **Règle** : tout texte visible ou accessible (`alt`, `aria-label`, `placeholder`, `title`) passe par `t(fr, en, lang)`. Les libellés de thème du menu et le footer violent encore cette règle (UX-11).
- **Typographie française** : espace insécable ou normale avant `!`, `?`, `:`, `;` selon la copie existante ; apostrophes droites dans le code actuel ; éviter le tiret cadratin `—` dans les nouveaux textes.
- **Ne pas** créer de dictionnaire centralisé sans demande : le projet fonctionne avec des paires inline `t(fr, en, lang)`.

## 6. Invariants produit à ne jamais casser

- Un seul thème actif à la fois, persistance après rechargement ; les deux thèmes doivent rester lisibles.
- La langue bascule instantanément sans rechargement et persiste après rechargement.
- Les liens externes (GitHub, sites live, mailto) ouvrent un nouvel onglet pour les `target="_blank"` et gardent `rel="noreferrer"`.
- La déduplication GitHub continue d'exclure les projets mis en avant et `excludedRepos` ; les forks restent masqués.
- La modale reste accessible au clavier (Échap, focus) et ne laisse pas le fond défiler.
- Le formulaire garde un retour visible pour succès et erreur ; ne jamais simuler un succès sans réponse réelle.
- Les compteurs et témoignages ne doivent jamais être fabriqués ni étendus sans source.
