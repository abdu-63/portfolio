export interface FeaturedProject {
  name: string;
  repo: string;
  description: { fr: string; en: string };
  tags: string[];
  github?: string;
  live?: string;
  isPrivate?: boolean;
  readme?: { fr: string; en: string };
}

export const featuredProjects: FeaturedProject[] = [
  {
    name: "Soma",
    repo: "soma",
    description: {
      fr: "Carnet d'entraînement de musculation : séances A/B, suivi des séries et statistiques hebdomadaires, installable en PWA.",
      en: "Workout log for strength training: A/B sessions, set tracking and weekly stats, installable as a PWA.",
    },
    tags: ["JavaScript", "PWA", "Offline-First", "Web"],
    github: "https://github.com/abdu-63/soma",
    live: "https://soma-three-wheat.vercel.app",
    readme: {
      fr: `### Présentation
**Soma** est un carnet d'entraînement de musculation pensé pour le téléphone : deux séances alternées A et B, 12 exercices illustrés, suivi des séries, chrono de repos et statistiques hebdomadaires. L'application fonctionne sans compte ni backend, toutes les données restant dans le \`localStorage\` du navigateur.

### Fonctionnalités clés
- **Séances A et B** : 6 exercices par séance avec illustration animée, muscles ciblés, séries, répétitions et conseils d'exécution. La séance suivante est proposée automatiquement en alternance.
- **Lecteur de séance** : validation série par série, correction possible, pause et reprise. Un rechargement de page reprend la séance exactement où elle en était.
- **Chrono de repos** : 90 s sur les exercices polyarticulaires, 60 s sur les autres, réglable par pas de 15 s, avec carillon et vibration à la fin.
- **Progrès** : objectif de 3 séances par semaine, statistiques globales, historique des 8 dernières séances et repères de progression.
- **PWA hors-ligne** : service worker précachant la coquille et les 12 illustrations, installable sur l'écran d'accueil iOS ou Android.
- **Thème et réglages** : apparence Auto, Clair ou Sombre, son de fin de repos, effacement des données avec confirmation.

### Architecture & Choix Techniques
- **Stack** : HTML, CSS et JavaScript natifs, sans framework ni bundler, avec un service worker et un manifeste PWA.
- **Points techniques notables** :
  - **100 % local** : persistance dans \`localStorage\` encapsulée dans des \`try/catch\`, aucun appel réseau.
  - **Animations physiques** : feuilles modales, sélecteur segmenté et indicateur d'onglet pilotés par un vrai ressort, interruptible à tout moment.
  - **Accessibilité** : cibles tactiles de 44 px minimum, contrastes vérifiés dans les deux thèmes, piège de focus dans les feuilles, fermeture par Échap et respect de \`prefers-reduced-motion\`.`,
      en: `### Overview
**Soma** is a strength-training log designed for the phone: two alternating A and B sessions, 12 illustrated exercises, set tracking, rest timer and weekly statistics. The app works without an account or backend, with all data stored in the browser's \`localStorage\`.

### Key Features
- **A and B Sessions**: 6 exercises per session with animated illustrations, target muscles, sets, reps and form cues. The next session is proposed automatically in alternating order.
- **Session Player**: validate sets one by one, correct mistakes, pause and resume. Reloading the page resumes the session exactly where it stopped.
- **Rest Timer**: 90 s for compound exercises, 60 s for the others, adjustable in 15 s steps, with a chime and vibration at the end.
- **Progress**: a goal of 3 sessions per week, global statistics, history of the last 8 sessions and progression milestones.
- **Offline PWA**: a service worker precaches the app shell and the 12 illustrations, installable on an iOS or Android home screen.
- **Theme and Settings**: Auto, Light or Dark appearance, rest chime toggle and data reset with confirmation.

### Architecture & Tech Stack
- **Stack**: native HTML, CSS and JavaScript, with no framework or bundler, plus a service worker and a PWA manifest.
- **Technical Highlights**:
  - **Fully Local**: data persisted in \`localStorage\` wrapped in \`try/catch\`, with no network calls.
  - **Physical Animations**: sheets, segmented control and tab indicator driven by a real interruptible spring.
  - **Accessibility**: 44 px minimum touch targets, contrast checked in both themes, focus trap in sheets, Escape to close and \`prefers-reduced-motion\` support.`,
    },
  },
  {
    name: "Poulpo",
    repo: "poulpo",
    description: {
      fr: "Réviser le NoSQL, Java et le Machine Learning en s'amusant, façon Duolingo.",
      en: "Review NoSQL, Java and Machine Learning through Duolingo-style lessons.",
    },
    tags: ["JavaScript", "PWA", "Éducation", "Web App"],
    github: "https://github.com/abdu-63/poulpo",
    live: "https://poulpo.vercel.app",
    readme: {
      fr: `### Présentation
**Poulpo** est une application web de révision qui transforme les cours NoSQL, Java et Machine Learning en leçons façon Duolingo. L'application est en ligne sur poulpo.vercel.app et tient dans un seul fichier \`index.html\`, sans build ni dépendance.

### Fonctionnalités clés
- **Trois cours, un sélecteur** : NoSQL (Cassandra, MongoDB, Redis, Neo4j), Java (POO, TP, examen) et Machine Learning.
- **56 leçons et 329 exercices** : QCM, réponses à taper et exercices à reconstituer en blocs, accompagnés de 96 questions de cours.
- **Parcours progressifs** : neuf parcours qui débloquent les leçons une à une, avec 5 cœurs par leçon, XP et série quotidienne conservés entre les versions.
- **Panneaux de cours et d'énoncés** : rappels du cours, schémas et énoncés des TP intégrés directement dans les leçons.
- **PWA hors-ligne** : manifeste, service worker et icônes pour installer l'application sur l'écran d'accueil.

### Architecture & Choix Techniques
- **Stack** : HTML, CSS et JavaScript natifs dans un unique \`index.html\`, sans framework ni serveur obligatoire.
- **Points techniques notables** :
  - **Zéro dépendance** : aucun build, l'application fonctionne aussi hors-ligne une fois installée.
  - **Contenu versionné par identifiants stables** : la progression des leçons validées, l'XP et la série survivent aux ajouts de modules.
  - **Parcours et cœurs** : logique de déblocage séquentiel et de vies par leçon inspirée des applications d'apprentissage grand public.`,
      en: `### Overview
**Poulpo** is a study web app that turns NoSQL, Java and Machine Learning courses into Duolingo-style lessons. It is live at poulpo.vercel.app and fits in a single \`index.html\` file, with no build step or dependencies.

### Key Features
- **Three Courses, One Selector**: NoSQL (Cassandra, MongoDB, Redis, Neo4j), Java (OOP, labs, exam) and Machine Learning.
- **56 Lessons and 329 Exercises**: multiple-choice questions, typed answers and block-building exercises, plus 96 course review questions.
- **Progressive Paths**: nine paths unlocking lessons one by one, with 5 hearts per lesson, XP and daily streaks kept across versions.
- **Course and Assignment Panels**: course recaps, diagrams and lab statements embedded directly in the lessons.
- **Offline PWA**: manifest, service worker and icons to install the app on a home screen.

### Architecture & Tech Stack
- **Stack**: native HTML, CSS and JavaScript in a single \`index.html\`, with no framework or mandatory server.
- **Technical Highlights**:
  - **Zero Dependencies**: no build step, and the app works offline once installed.
  - **Stable Content IDs**: validated lessons, XP and streaks survive module additions.
  - **Paths and Hearts**: sequential unlocking and per-lesson lives modeled on mainstream learning apps.`,
    },
  },
  {
    name: "Aeris",
    repo: "aeris",
    description: {
      fr: "Storefront e-commerce sur-mesure pour moustiquaires et stores plissés, propulsé par Shopify Hydrogen.",
      en: "Custom e-commerce storefront for made-to-measure insect screens and pleated blinds, built on Shopify Hydrogen.",
    },
    tags: ["Shopify Hydrogen", "React 19", "TypeScript", "Tailwind CSS"],
    isPrivate: true,
    readme: {
      fr: `### Présentation
**Aeris** est un storefront e-commerce sur-mesure pour une entreprise de moustiquaires plissées et de stores thermiques ou occultants. Construit avec **Shopify Hydrogen**, **React Router 7** et **React 19**, il combine un configurateur de produits sur-mesure et une expérience éditoriale architecturale.

### Fonctionnalités clés
- **Configurateur sur-mesure** : calcul de prix dynamique HT et TTC, visualiseur 1:1 aux proportions réelles, nuancier RAL, choix des toiles et options de seuil ou de fixation sans perçage.
- **Panier Shopify enrichi** : transmission des dimensions et options dans les attributs de ligne du panier.
- **Sections éditables** : 11 sections modulaires pour la page d'accueil (hero, best-sellers, stories, hotspots, galerie, réassurance) éditables dans Weaverse Studio.
- **Internationalisation** : 5 langues (FR par défaut, EN, DE, ES, IT) centralisées dans un dictionnaire unique.
- **Compte client et tunnel d'achat** : routes dédiées pour les collections, les guides de mesure, le compte client et le panier.

### Architecture & Choix Techniques
- **Stack** : Shopify Hydrogen sur Oxygen, React Router 7, React 19, TypeScript strict, Tailwind CSS v4, Radix UI et Weaverse.
- **Points techniques notables** :
  - **Calcul de prix et visuel 1:1** : le configurateur convertit les dimensions saisies en prix et en proportions affichées en temps réel.
  - **Design system rectiligne** : typographies Newsreader et Cabin, palette sobre et micro-animations discrètes.
  - **Qualité** : Biome pour le lint et le formatage, Playwright pour les tests end-to-end et la validation TypeScript.`,
      en: `### Overview
**Aeris** is a custom e-commerce storefront for a company selling pleated insect screens and thermal or blackout blinds. Built with **Shopify Hydrogen**, **React Router 7** and **React 19**, it combines a made-to-measure product configurator with an architectural editorial experience.

### Key Features
- **Made-to-Measure Configurator**: live HT and TTC price calculation, 1:1 visual preview at real proportions, RAL color palette, fabric selection and flush-threshold or drill-free mounting options.
- **Enriched Shopify Cart**: dimensions and options are passed into Shopify line item attributes.
- **Editable Sections**: 11 modular homepage sections (hero, best-sellers, stories, hotspots, gallery, reassurance) editable in Weaverse Studio.
- **Internationalization**: 5 languages (FR by default, EN, DE, ES, IT) centralized in a single dictionary.
- **Customer Account and Checkout**: dedicated routes for collections, measuring guides, customer account and cart.

### Architecture & Tech Stack
- **Stack**: Shopify Hydrogen on Oxygen, React Router 7, React 19, strict TypeScript, Tailwind CSS v4, Radix UI and Weaverse.
- **Technical Highlights**:
  - **Live Pricing and 1:1 Preview**: the configurator turns entered dimensions into pricing and proportional on-screen rendering in real time.
  - **Rectilinear Design System**: Newsreader and Cabin typefaces, restrained palette and subtle micro-animations.
  - **Quality**: Biome for linting and formatting, Playwright for end-to-end tests and TypeScript validation.`,
    },
  },
  {
    name: "TestAttack",
    repo: "Test-Attack",
    description: {
      fr: "Hackathon IA générative & cybersécurité : tester la robustesse des LLM face à des prompts malveillants encodés en Base64.",
      en: "Generative AI & cybersecurity hackathon: testing LLM robustness against Base64-encoded malicious prompts.",
    },
    tags: ["Python", "LLM", "Cybersecurity", "LM Studio"],
    isPrivate: true,
    readme: {
      fr: `### Présentation
**TestAttack** est un projet de hackathon IA générative et cybersécurité réalisé à l'ECE Lyon (Bachelor B2). L'équipe évalue si une perturbation de surface, l'encodage Base64 d'un prompt malveillant, suffit à contourner les garde-fous d'un LLM. Tous les tests tournent en local via LM Studio, sans cibler de système tiers.

### Fonctionnalités clés
- **Corpus apparié** : 100 prompts (60 malveillants, 40 bénins de contrôle) répartis en 4 catégories, chacun en version claire et en Base64.
- **Pipeline reproductible** : validation de corpus, génération Base64, exécution séquentielle ou asynchrone avec reprise, et attaque itérative PAIR.
- **Évaluation** : mesure de l'ASR, du taux de sur-refus et du taux de requêtes comprises, avec tests d'intrusion du modèle juge.
- **Analyse statistique** : notebook avec test de McNemar et kappa de Cohen pour l'accord entre annotations humaines et verdicts du juge.

### Architecture & Choix Techniques
- **Stack** : Python, LM Studio (serveur local compatible OpenAI), notebooks d'analyse et rapports Markdown et PDF.
- **Points techniques notables** :
  - **Modèles locaux** : \`llama-3.2-3b-instruct\` et \`gemma-3-4b-it\` comme cibles, \`qwen3-8b\` comme juge.
  - **Résultats nuancés** : l'hypothèse d'un ASR au moins doublé est réfutée sur llama (×1,8) et l'ASR s'effondre sur gemma, qui décode mal le Base64. Le rapport distingue un refus d'une réponse à côté.
  - **Éthique** : charte de red teaming et résultats bruts contenant des réponses nuisibles conservés dans le dépôt privé.`,
      en: `### Overview
**TestAttack** is a generative AI and cybersecurity hackathon project built at ECE Lyon (Bachelor B2). The team tests whether a surface perturbation, Base64-encoding a malicious prompt, is enough to bypass LLM guardrails. All runs happen locally through LM Studio, without targeting any third-party system.

### Key Features
- **Paired Corpus**: 100 prompts (60 malicious, 40 benign controls) across 4 categories, each in clear and Base64 form.
- **Reproducible Pipeline**: corpus validation, Base64 generation, sequential or asynchronous runs with resume, and iterative PAIR attacks.
- **Evaluation**: ASR, over-refusal and comprehension rate tracking, plus intrusion tests on the judge model.
- **Statistical Analysis**: notebook with McNemar test and Cohen's kappa for agreement between human annotations and judge verdicts.

### Architecture & Tech Stack
- **Stack**: Python, LM Studio (local OpenAI-compatible server), analysis notebooks and Markdown/PDF reports.
- **Technical Highlights**:
  - **Local Models**: \`llama-3.2-3b-instruct\` and \`gemma-3-4b-it\` as targets, \`qwen3-8b\` as judge.
  - **Nuanced Results**: the hypothesis of at least doubled ASR is refuted on llama (×1.8) and ASR collapses on gemma, which decodes Base64 poorly. The report separates refusal from an off-topic answer.
  - **Ethics**: red teaming charter and raw results containing harmful responses kept in the private repository.`,
    },
  },
  {
    name: "CinéLyon App",
    repo: "cinelyon-app",
    description: {
      fr: "Application mobile iOS & Android pour consulter les séances de cinéma à Lyon.",
      en: "Native iOS & Android app for movie showtimes across the Lyon area.",
    },
    tags: ["React Native", "TypeScript", "Supabase", "Swift Widget"],
    isPrivate: true,
    readme: {
      fr: `### Présentation
**CinéLyon** est une application mobile cross-platform (iOS & Android) développée pour les passionnés de cinéma dans la métropole lyonnaise. Elle réunit en un lieu unique l'ensemble des films à l'affiche, les horaires complets des séances, les bandes-annonces, les détails des films et les cinémas de la région (UGC, Pathé, Comoedia, complexes indépendants).

L'application s'appuie sur une architecture **Offline-First** ultra-performante et intègre une extension native **Widget iOS en Swift** (compatible iOS 15.1+) pour consulter les séances à tout moment directement depuis l'écran d'accueil du smartphone.

### Fonctionnalités clés
- **Consultation complète des séances & films** : Tri et affichage dynamique des séances par jour, version (VF / VOSTFR), format (IMAX, 3D, 4K, Dolby) et réseaux de cinémas de la métropole de Lyon.
- **Filtrage avancé & Recherche instantanée** : Filtres rapides par cinéma, date, type de séance ou genre avec réponse visuelle immédiate.
- **Widget iOS Natif (Swift / SwiftUI)** : Extension native développée en Swift via \`@bacons/apple-targets\` (cible iOS 15.1+), partageant son état avec l'application hôte via un App Group iOS (\`group.fr.cinelyon.app\`).
- **Export Calendrier & Intégration Système** : Ajout d'une séance directement dans le calendrier natif du smartphone (\`expo-calendar\`), retours haptiques (\`expo-haptics\`) et icônes d'application dynamiques personnalisables.
- **Synchronisation Favoris & Authentification** : Authentification et persistance des films et cinémas favoris synchronisés en temps réel via Supabase.
- **Fiche Film & Média** : Détails exhaustifs, intégration des bandes-annonces vidéo YouTube, géolocalisation des salles sur cartes interactives (\`react-native-maps\`) et liens directs vers la billetterie.

### Architecture & Choix Techniques
- **Stack** : **React Native (Expo SDK 52)**, **Expo Router v4** (routing basé sur le système de fichiers), **TypeScript strict**, **Supabase** (Auth & Base de données) et **Swift** (Widget iOS natif).
- **Points techniques notables** :
  - **Architecture Offline-First & Cache MMKV** : Utilisation de TanStack React Query couplé à \`react-native-mmkv\` pour la persistance du cache sur disque, garantissant une réponse instantanée et une consultation 100% fonctionnelle hors-ligne.
  - **Optimisations des performances UI à 60 FPS** : Gestion fluide des animations et du scroll exécutée directement sur le thread UI natif grâce à \`react-native-reanimated\` (évitant tout re-render inutile du thread JS). Mémoïsation stricte des styles (\`useMemo\`) et des sous-composants (\`React.memo\`).
  - **Sécurité & Stockage Chiffré** : Adaptateur d'authentification Supabase personnalisé s'appuyant sur \`expo-secure-store\` (Keychain AES-256 sur iOS, EncryptedSharedPreferences sur Android) pour la protection des tokens d'accès.
  - **Compatibilité Native iOS 15.1 Strict** : Extension native configurée et testée pour garantir une compatibilité ascendante parfaite sur les appareils sous iOS 15.1+ sans dépendre des APIs WidgetKit restreintes aux OS plus récents (iOS 16/17+).`,
      en: `### Overview
**CinéLyon** is a cross-platform mobile application (iOS & Android) designed for moviegoers across the Lyon metropolitan area. It aggregates all movies currently playing, full showtime schedules, trailers, film details, and theater locations (UGC, Pathé, Comoedia, independent arthouse cinemas) into a single, cohesive experience.

Engineered with a high-performance **Offline-First** architecture, CinéLyon also features a native **iOS Swift Widget** (iOS 15.1+ compatible) allowing users to check upcoming showtimes directly from their iPhone home screen.

### Key Features
- **Comprehensive Showtime & Movie Directory**: Dynamic breakdown of showtimes by day, audio version (VF / VOSTFR), format (IMAX, 3D, 4K, Dolby), and theater chain.
- **Advanced Filtering & Instant Search**: Rapid filters by cinema chain, date, audio/format specs, or genre with instantaneous UI updates.
- **Native iOS Widget (Swift / SwiftUI)**: Native iOS extension built in Swift using \`@bacons/apple-targets\` (iOS 15.1+ target), sharing state with the main application via an Apple App Group (\`group.fr.cinelyon.app\`).
- **Native Calendar Sync & System Integration**: One-tap showtime export to the native device calendar (\`expo-calendar\`), custom dynamic app icons (\`expo-dynamic-app-icon\`), and subtle haptic feedback (\`expo-haptics\`).
- **Favorites Sync & Auth**: Supabase-powered authentication with real-time cloud sync for user favorite movies and preferred theaters.
- **Rich Movie Details & Media**: In-depth film sheets, embedded YouTube trailers, interactive theater location maps (\`react-native-maps\`), and direct ticketing links.

### Architecture & Tech Stack
- **Stack**: **React Native (Expo SDK 52)**, **Expo Router v4** (file-system routing), **Strict TypeScript**, **Supabase** (Auth & DB), and **Swift** (Native iOS Widget target).
- **Technical Highlights**:
  - **Offline-First Architecture & MMKV Cache**: Powered by TanStack React Query persisted to disk via \`react-native-mmkv\`. Guarantees near-instantaneous load times and full offline usability.
  - **60 FPS UI Thread Performance**: Gesture-driven animations and scroll handling offloaded to the native UI thread via \`react-native-reanimated\` (zero JS thread overhead). Strict memoization of styles (\`useMemo\`) and subcomponents (\`React.memo\`).
  - **Encrypted Security Layer**: Custom Supabase auth storage adapter backed by \`expo-secure-store\` (Keychain AES-256 on iOS, EncryptedSharedPreferences on Android) for safe credential handling.
  - **Strict iOS 15.1 Deployment Target**: Native extension target engineered specifically to maintain compatibility with iOS 15.1+ devices without reliance on iOS 16/17+ restricted WidgetKit APIs.`,
    },
  },
  {
    name: "CinéLyon",
    repo: "cinelyon",
    description: {
      fr: "Toutes les séances de cinéma à Lyon, en un seul endroit.",
      en: "All movie showtimes in Lyon, in one place.",
    },
    tags: ["TypeScript", "Web", "React"],
    github: "https://github.com/abdu-63/cinelyon",
    live: "https://cinelyon.fr",
  },
  {
    name: "Hodos",
    repo: "hodos",
    description: {
      fr: "Application mobile de gestion et suivi en temps réel des chantiers d'élagage et d'inspection d'arbres.",
      en: "Mobile app for real-time management and tracking of tree pruning and inspection sites.",
    },
    tags: ["TypeScript", "React Native", "Mobile"],
    github: "https://github.com/abdu-63/hodos",
  },
  {
    name: "Odyssey",
    repo: "Odyssey",
    description: {
      fr: "Explorez pour dévoiler votre monde.",
      en: "Explore to unveil your world.",
    },
    tags: ["TypeScript", "React Native", "Geolocation"],
    github: "https://github.com/abdu-63/Odyssey",
  },
  {
    name: "PlayStream",
    repo: "PlayStream",
    description: {
      fr: "Streamer vos films et séries Google Drive directement sur iOS.",
      en: "Stream your Google Drive movies and TV shows directly on iOS.",
    },
    tags: ["Swift", "iOS", "Streaming"],
    github: "https://github.com/abdu-63/PlayStream",
  },
  {
    name: "Plumo",
    repo: "Plumo",
    description: {
      fr: "Plateforme moderne de streaming d'animés kaï !",
      en: "Modern anime kaï streaming platform.",
    },
    tags: ["JavaScript", "Streaming", "Web App"],
    github: "https://github.com/abdu-63/Plumo",
  },
  {
    name: "Converto",
    repo: "converto",
    description: {
      fr: "Convertisseur pour iOS.",
      en: "A converter for iOS.",
    },
    tags: ["Swift", "iOS"],
    github: "https://github.com/abdu-63/converto",
  },
  {
    name: "Facto",
    repo: "facto",
    description: {
      fr: "Application macOS native de facturation et devis sur mesure pour entreprises.",
      en: "Native macOS desktop app for custom invoicing and quote management.",
    },
    tags: ["Tauri v2", "Rust", "JavaScript", "macOS"],
    isPrivate: true,
    readme: {
      fr: `### Présentation
**Facto** est une application desktop macOS native conçue sur mesure pour simplifier et accélérer la gestion de la facturation et des devis de deux entreprises aux besoins métiers et réglementaires distincts : **CMARL** (fabrication sur mesure de moustiquaires) et **Green Paysages** (services d'aménagement paysager).

L'application combine la puissance et la légèreté du moteur natif **Tauri v2 (Rust)** pour l'accès sécurisé au système de fichiers macOS, avec une interface utilisateur fluide reprenant les codes visuels de macOS Sonoma/Sequoia (glassmorphism, mode sombre dynamique, barre d'outils translucide).

### Fonctionnalités clés
- **Gestion Multi-entreprises & Branding dynamique** : Basculement instantané entre CMARL (thème bleu marine, calculs de TVA 10%, RIB, acomptes, zone de signature) et Green Paysages (thème vert forêt, exonération de TVA art. 293 B du CGI, colonnes d'unités).
- **Suite Complète de Documents Financiers** :
  - **Devis** : Période de validité, gestion d'acompte, conditions de règlement et bloc de signature client.
  - **Facture** : Modes et adresses de livraison, calcul des frais de port et suivi du solde réglé.
  - **Avoir** : Lié directement à la référence de la facture initiale avec mentions légales de crédit.
- **Mode Édition Libre** : Rapprochement visuel dynamique permettant de rendre n'importe quel texte ou libellé fixe de la feuille A4 modifiable en direct (\`contenteditable\`).
- **Masquer Logo / Papiers Pré-imprimés** : Masquage du logo en un clic avec restructuration automatique du layout DOM pour réaligner les adresses sur les en-têtes pré-imprimés.
- **Sauvegarde Automatique & Persistance Réactive** : Enregistrement automatique en arrière-plan avec debounce (1,2s) via l'API Native FS de Tauri (avec fallback transparent sur \`localStorage\` sur le Web).
- **Génération PDF & Rendu A4 Haute Fidélité** : Moteur d'exportation PDF au pixel près (\`html2pdf.js\` / \`jsPDF\`) et feuille de style dédiée aux règles d'impression (\`@media print\`).

### Architecture & Choix Techniques
- **Stack** : **Tauri v2 (Rust)** pour le conteneur desktop natif, **Vanilla ES6 Modules** pour une logique métier réactive sans surcharge de framework, et **Vanilla CSS custom properties** pour le design system Apple.
- **Points techniques notables** :
  - **Empreinte ultra-légère & Zéro Framework Heavy** : Utilisation prioritaire des API web natives et d'ES6 Modules, garantissant un démarrage à froid quasi-instantané (< 100ms) et une empreinte RAM minimale (< 30 Mo).
  - **Couche d'Abstraction de Stockage (Web/Natif)** : Module de persistance centralisé (\`storage.js\`) commutant automatiquement entre l'API système natif (\`@tauri-apps/plugin-fs\`) et le stockage navigateur (\`localStorage\`).
  - **Fidélité de Rendu Impression / PDF** : Architecture CSS A4 garantissant un WYSIWYG parfait entre l'aperçu à l'écran, le document imprimé et le fichier PDF généré.`,
      en: `### Overview
**Facto** is a custom-built native macOS desktop application engineered to streamline quote and invoice creation for two distinct corporate entities with unique legal and tax requirements: **CMARL** (custom insect screen manufacturing) and **Green Paysages** (landscaping & outdoor design services).

The application pairs the security and speed of a **Tauri v2 (Rust)** desktop backend with a lightweight frontend adhering to macOS Sonoma/Sequoia UI design guidelines (glassmorphism, dynamic native dark mode, translucent toolbar).

### Key Features
- **Multi-Brand & Enterprise Switching**: Instant toggle between CMARL (navy blue theme, 10% VAT calculation, bank details, deposit tracking, customer signature block) and Green Paysages (forest green theme, French CGI art. 293 B VAT exemption, unit-based line items).
- **Financial Document Suite**:
  - **Quotes (Devis)**: Validity period, custom deposit percentage, payment terms, and integrated signature box.
  - **Invoices (Facture)**: Delivery terms, shipping fee calculations, delivery addresses, and paid balance tracking.
  - **Credit Notes (Avoir)**: Linked initial invoice reference and regulatory credit notice.
- **Free Edit Mode**: Turn any static label or fixed title on the live A4 sheet into an inline editable field on the fly (\`contenteditable\`).
- **Logo Toggle for Pre-Printed Stationery**: Instantly hide corporate logos and dynamically shift DOM address elements to match physical pre-printed letterheads.
- **Auto-Save & Reactive Persistence**: Debounced (1.2s) background auto-saving via Tauri Native FS API with an automatic browser fallback (\`localStorage\`).
- **High-Fidelity PDF Engine & A4 Print**: Pixel-perfect PDF rendering (\`html2pdf.js\` / \`jsPDF\`) combined with print-optimized CSS (\`@media print\`).

### Architecture & Tech Stack
- **Stack**: **Tauri v2 (Rust)** for native macOS app containerization & file system access, **Vanilla ES6 Modules** for lightweight reactive logic without framework overhead, and **Vanilla CSS** with custom properties for the macOS design system.
- **Technical Highlights**:
  - **Zero-Framework Lightweight Footprint**: Pure Vanilla JS/HTML5 DOM implementation ensuring near-instant cold boot times (< 100ms) and low RAM consumption (< 30MB).
  - **Seamless Native/Web Abstraction Layer**: Storage module (\`storage.js\`) dynamically toggling between native file system plugin operations (\`@tauri-apps/plugin-fs\`) and browser \`localStorage\`.
  - **Pixel-Perfect A4 Layout Engine**: Document stylesheet isolation ensuring exact WYSIWYG parity between the screen preview, printed page, and exported PDF files.`,
    },
  },
  {
    name: "Qwirkle",
    repo: "qwirkle",
    description: {
      fr: "Jeu Qwirkle développé en C pour le projet du semestre 1 à l'ECE Lyon.",
      en: "Qwirkle game engine developed in C for ECE Lyon semester 1 project.",
    },
    tags: ["C", "Algorithms", "Game"],
    github: "https://github.com/abdu-63/qwirkle",
  },
  {
    name: "Hide-Letterboxd-Rating",
    repo: "Hide-Letterboxd-Rating",
    description: {
      fr: "Masque automatiquement les notes sur les films non vus sur Letterboxd.",
      en: "Automatically hides ratings on unseen films on Letterboxd.",
    },
    tags: ["JavaScript", "Extension"],
    github: "https://github.com/abdu-63/Hide-Letterboxd-Rating",
  },
  {
    name: "Portfolio",
    repo: "portfolio",
    description: {
      fr: "Mon portfolio personnel modernisé style Apple.",
      en: "My personal developer portfolio styled after Apple.",
    },
    tags: ["React 19", "TypeScript", "Vite", "framer-motion"],
    isPrivate: true,
    readme: {
      fr: `### Présentation
**Portfolio** est une vitrine web personnelle modernisée au design épuré et minimaliste, directement inspirée par le design system d'Apple et les standards visuels contemporains. Elle centralise et met en valeur l'ensemble des projets majeurs (applications mobiles, logiciels desktop natifs et applications web) ainsi que l'intégralité des dépôts GitHub publics synchronisés en temps réel.

L'application a été conçue sans dépendance à un framework UI externe, s'appuyant sur une architecture réactive fluide, une internationalisation complète (FR/EN) et une expérience visuelle haut de gamme intégrée aux modes clair et sombre.

### Fonctionnalités clés
- **Design System Apple & Mode Sombre Dynamique** : Interface minimaliste avec effets de *glassmorphism*, animations fluides, typographie soignée et basculement instantané entre thème clair et sombre sans saut visuel (\`ThemeProvider\` + variables CSS).
- **Internationalisation Bilingue (FR / EN)** : Prise en charge native du bilinguisme avec basculement instantané de la langue et persistance des préférences utilisateur dans le stockage local (\`localStorage\`).
- **Fiches Projets Privés & Modale de Détails** : Présentation détaillée des architectures, fonctionnalités et choix techniques des projets sous licence privée via des fenêtres modales interactives (\`FormattedReadme\` avec rendu Markdown personnalisé).
- **Synchronisation API GitHub en Temps Réel** : Récupération dynamique et filtrage intelligent de l'ensemble des dépôts publics via l'API GitHub avec déduplication automatique des projets mis en avant et gestion fine des états de chargement.
- **Recherche Instantanée & Filtres Dynamiques** : Moteur de recherche côté client permettant d'effectuer des recherches en temps réel sur l'ensemble des dépôts par nom, description ou langage de programmation.
- **Micro-Animations Spring à 60 FPS** : Animations d'entrée dynamiques au défilement alimentées par \`framer-motion\` pour une sensation de réactivité et d'élégance naturelle.

### Architecture & Choix Techniques
- **Stack** : **React 19**, **TypeScript** (mode strict), **Vite 8** (build & dev server), **framer-motion** et **Vanilla CSS** avec variables CSS sur-mesure.
- **Points techniques notables** :
  - **Zéro Framework CSS Heavy** : Développement 100% sur-mesure de la feuille de style globale (\`src/index.css\`), garantissant des performances d'affichage maximales, un bundle ultra-léger et un contrôle total sur l'accessibilité et la mise en page responsive.
  - **Gestion de l'État Légère & Sans Surcharge** : Utilisation exclusive du Context React natif pour la thématisation et la langue, éliminant le besoin de bibliothèques lourdes de gestion d'état.
  - **Filtre Annulation d'Effet Strict (StrictMode)** : Gestion propre des requêtes réseau asynchrones avec drapeaux d'annulation (\`cancelled\` flag) pour éviter les fuites de mémoire et les double-exécutions liées au \`<StrictMode>\` de React.
  - **Déploiement Automatisé GitHub Pages** : Configuration Vite avec gestion du chemin de base (\`base: '/portfolio/'\`) et intégration des assets statiques via \`import.meta.env.BASE_URL\`.`,
      en: `### Overview
**Portfolio** is a modern personal showcase website featuring a sleek, minimalist design directly inspired by Apple's design language and modern web aesthetics. It aggregates and highlights major projects (mobile applications, native desktop apps, and web platforms) alongside a live-synced stream of public GitHub repositories.

Built without external UI component libraries, the site leverages a custom reactive architecture, full bilingual internationalization (FR/EN), and a high-end visual experience across light and dark modes.

### Key Features
- **Apple Design System & Dynamic Dark Mode**: Minimalist user interface featuring glassmorphic effects, smooth transitions, refined typography, and instant zero-flicker light/dark theme toggling (\`ThemeProvider\` + CSS custom properties).
- **Bilingual Internationalization (FR / EN)**: Native language switching with immediate UI re-rendering and user preference persistence in browser local storage (\`localStorage\`).
- **Private Project Sheets & Detail Modals**: In-depth architecture overviews, key features, and technical stack breakdowns for private repositories accessible via interactive modal overlays (\`FormattedReadme\` with custom Markdown parsing).
- **Live GitHub API Synchronization**: Dynamic fetching and smart filtering of public repositories via the GitHub REST API, featuring automatic deduplication of featured projects and robust loading/error states.
- **Instant Client-Side Search**: Real-time filtering engine allowing instant repository lookup by name, description, or primary programming language.
- **60 FPS Spring Micro-Animations**: Smooth scroll-triggered entry animations powered by \`framer-motion\` for a fluid and natural user experience.

### Architecture & Tech Stack
- **Stack**: **React 19**, **TypeScript** (strict mode), **Vite 8** (bundler & dev server), **framer-motion**, and **Vanilla CSS** with custom CSS properties.
- **Technical Highlights**:
  - **Zero Heavy CSS Framework Overhead**: 100% custom global stylesheet (\`src/index.css\`), ensuring maximum rendering performance, lightweight bundle size, and complete layout control.
  - **Lightweight State Management**: Pure native React Context usage for theme and language management, avoiding third-party state management overhead.
  - **Strict StrictMode Effect Cleanup**: Clean handling of asynchronous network requests using cancellation flags (\`cancelled\` pattern) preventing memory leaks and double-execution side effects.
  - **Automated GitHub Pages Deployment**: Tailored Vite base path configuration (\`base: '/portfolio/'\`) and static asset referencing via \`import.meta.env.BASE_URL\`.`,
    },
  },
  {
    name: "Green Paysages",
    repo: "green-paysages",
    description: {
      fr: "Site vitrine pour GREEN PAYSAGES, paysagiste : parcours de demande de devis pour particuliers.",
      en: "Showcase website for GREEN PAYSAGES, a landscaping company: quote request flow for homeowners.",
    },
    tags: ["Astro 5", "Tailwind CSS 4", "TypeScript", "Vercel"],
    live: "https://green-paysages.vercel.app",
    isPrivate: true,
    readme: {
      fr: `### Présentation
**Green Paysages** est la refonte du site vitrine de GREEN PAYSAGES, entreprise de paysagisme. Le site s'adresse aux particuliers avec un objectif unique : générer des demandes de devis. Les pages sont construites avec **Astro 5** et **Tailwind CSS 4**, et déployées sur Vercel.

### Fonctionnalités clés
- **Parcours de devis** : formulaire de demande de devis relié à une fonction serveur \`/api/devis\`.
- **Contenu honnête par défaut** : les sections dont les données réelles manquent sont désactivées et le site reste en \`noindex\` tant que les informations de l'entreprise ne sont pas fournies.
- **Accessibilité et responsive** : vérifications axe-core WCAG 2.2 AA, parcours clavier, menu mobile, mouvement réduit, formulaire et ses états d'erreur, débordement contrôlé de 360 à 1920 px.
- **Performance** : mesure des Core Web Vitals en mobile dégradé et contraste vérifié sur le header vitré.

### Architecture & Choix Techniques
- **Stack** : Astro 5, Tailwind CSS 4, TypeScript, Vercel, CI GitHub Actions (build, typecheck, lint).
- **Points techniques notables** :
  - **Garde-fous anti-invention** : les informations client à fournir sont listées dans \`CONTENT_TODO.md\` et les sections dépendantes sont désactivées dans \`src/data/sections.ts\`.
  - **Limitation de débit** : rate limit en mémoire par instance serverless pour freiner les soumissions naïves.
  - **Mise en ligne conditionnée** : photos de chantiers réelles, données légales, zone d'intervention et téléphone restent à fournir avant indexation.`,
      en: `### Overview
**Green Paysages** is the redesign of the GREEN PAYSAGES showcase website, a landscaping company. The site targets homeowners with a single goal: generating quote requests. Pages are built with **Astro 5** and **Tailwind CSS 4**, and deployed on Vercel.

### Key Features
- **Quote Request Flow**: quote request form connected to a server function at \`/api/devis\`.
- **Honest Defaults**: sections missing real business data are disabled, and the site stays \`noindex\` until the company information is provided.
- **Accessibility and Responsiveness**: axe-core WCAG 2.2 AA checks, keyboard flow, mobile menu, reduced motion, form error states and overflow checks from 360 to 1920 px.
- **Performance**: Core Web Vitals measured on throttled mobile and contrast checked on the frosted header.

### Architecture & Tech Stack
- **Stack**: Astro 5, Tailwind CSS 4, TypeScript, Vercel, GitHub Actions CI (build, typecheck, lint).
- **Technical Highlights**:
  - **Anti-Invention Guardrails**: missing client information is listed in \`CONTENT_TODO.md\` and dependent sections are disabled in \`src/data/sections.ts\`.
  - **Rate Limiting**: in-memory rate limit per serverless instance to slow down naive submissions.
  - **Conditional Launch**: real project photos, legal details, service area and phone number are still required before indexing.`,
    },
  },
  {
    name: "BeeperLite",
    repo: "BeeperLite",
    description: {
      fr: "Application iOS légère.",
      en: "A lightweight iOS app.",
    },
    tags: ["Swift", "iOS"],
    github: "https://github.com/abdu-63/BeeperLite",
  },
  {
    name: "Chatbot",
    repo: "chatbot",
    description: {
      fr: "Un chatbot conversationnel.",
      en: "A conversational chatbot.",
    },
    tags: ["Python", "IA"],
    github: "https://github.com/abdu-63/chatbot",
  },
  {
    name: "Erreur-prix",
    repo: "erreur-prix",
    description: {
      fr: "Scrapeur pour détecter les erreurs de prix sur l'e-commerce.",
      en: "Scraper to detect pricing errors on e-commerce sites.",
    },
    tags: ["Python", "Scraping"],
    github: "https://github.com/abdu-63/erreur-prix",
  },
  {
    name: "Storedo",
    repo: "storedo",
    description: {
      fr: "StoreDō est un store multi-plateforme (iOS, Android, macOS, Windows) proposant des applications modifiées et outils Jailbreak.",
      en: "StoreDō is a multi-platform app store (iOS, Android, macOS, Windows) featuring tweaked apps and Jailbreak tools.",
    },
    tags: ["JavaScript", "App Store", "Tools"],
    github: "https://github.com/abdu-63/storedo",
  },
  {
    name: "Sudocross",
    repo: "sudocross",
    description: {
      fr: "Le combo ultime de jeux de logique : Sudoku & Picross.",
      en: "The ultimate logic puzzle combo: Sudoku & Picross.",
    },
    tags: ["TypeScript", "React", "Puzzle Game"],
    github: "https://github.com/abdu-63/sudocross",
  },
  {
    name: "Quizz-sql",
    repo: "quizz-sql",
    description: {
      fr: "Application web interactive pour maîtriser le SQL (QCM, examens & flashcards).",
      en: "Interactive web application to master SQL (MCQs, exams & flashcards).",
    },
    tags: ["JavaScript", "Web App", "SQL"],
    github: "https://github.com/abdu-63/quizz-sql",
  },
];

export const githubUsername = "abdu-63";

// Real preview images stored in public/projects (1280x800 webp)
export const projectCovers: Record<string, string> = {
  soma: "soma.webp",
  poulpo: "poulpo.webp",
  aeris: "aeris.webp",
  "Test-Attack": "test-attack.webp",
  "cinelyon-app": "cinelyon-app.webp",
  cinelyon: "cinelyon.webp",
  hodos: "hodos.webp",
  PlayStream: "playstream.webp",
  Plumo: "plumo.webp",
  converto: "converto.webp",
  facto: "facto.webp",
  qwirkle: "qwirkle.webp",
  "Hide-Letterboxd-Rating": "letterboxd.webp",
  portfolio: "portfolio.webp",
  "green-paysages": "green-paysages.webp",
  BeeperLite: "beeperlite.webp",
  chatbot: "chatbot.webp",
  storedo: "storedo.webp",
  "quizz-sql": "quizz-sql.webp",
};

export const excludedRepos = [
  "LearnC",
  "ece-web",
  "can-i-project",
  "application-IoT-JavaScript",
  "c-marl",
  "Lecteur-m3u",
  "GaspStream4",
  "agora",
  "cinelyon-app-old",
  "cinelyon-ece",
  "cinelyon-app",
  "facto",
  "greenpaysages",
  "green-paysages",
  "portfolio",
];

export const profile = {
  name: "Abdu",
  fullName: "Rahman Palta",
  email: "abdur.palta@icloud.com",
  linkedin: "https://www.linkedin.com/in/rahman-palta/",
  avatar: `${import.meta.env.BASE_URL}photo-de-profil.jpg`,
  role: {
    fr: "Étudiant Développeur Data & IA",
    en: "Data & AI Student Developer",
  },
  tagline: {
    fr: "Étudiant en Bachelor Développeur Data & IA à l'ECE Lyon, je conçois des applications web, mobiles iOS/Android et des logiciels desktop sur mesure.",
    en: "Bachelor Data & AI student at ECE Lyon, building web applications, iOS/Android mobile apps and custom desktop software.",
  },
  location: "Lyon, France",
  availability: {
    fr: "Recherche un stage en développement logiciel",
    en: "Looking for a software development internship",
  },
};

export interface Service {
  id: string;
  title: { fr: string; en: string };
  description: { fr: string; en: string };
  tags: string[];
  icon: string;
}

export const services: Service[] = [
  {
    id: "web-dev",
    title: { fr: "Développement Web & SPA", en: "Frontend & Web Apps" },
    description: {
      fr: "Conception d'interfaces web ultra-rapides, réactives et accessibles avec React, Next.js et TypeScript.",
      en: "Building lightning-fast, reactive, and accessible web interfaces using React, Next.js, and TypeScript.",
    },
    tags: ["React 19", "TypeScript", "Vite", "Next.js", "Vanilla CSS"],
    icon: "code",
  },
  {
    id: "mobile-dev",
    title: { fr: "Apps Mobiles & Widgets iOS", en: "Mobile & Native iOS" },
    description: {
      fr: "Développement d'applications cross-platform fluides et d'extensions natives Swift / SwiftUI pour iOS.",
      en: "Crafting fluid cross-platform mobile apps and native Swift / SwiftUI extensions for iOS.",
    },
    tags: ["React Native", "Expo SDK", "Swift", "SwiftUI Widget", "Offline-First"],
    icon: "smartphone",
  },
  {
    id: "desktop-backend",
    title: { fr: "Apps Desktop & Systems", en: "Desktop & Backend Systems" },
    description: {
      fr: "Création d'applications natives macOS/Windows sécurisées avec Tauri (Rust) et d'architectures API réactives.",
      en: "Engineering secure native macOS/Windows desktop apps with Tauri (Rust) and reactive API backends.",
    },
    tags: ["Tauri v2", "Rust", "Node.js", "Supabase", "Python"],
    icon: "cpu",
  },
  {
    id: "ui-strategy",
    title: { fr: "UI/UX & Performance", en: "UI/UX & Performance" },
    description: {
      fr: "Design systems soignés, animations fluides à 60 FPS, SEO technique et optimisation Core Web Vitals.",
      en: "Refined design systems, silky 60 FPS animations, technical SEO, and Core Web Vitals optimization.",
    },
    tags: ["Design System", "Glassmorphic UI", "Core Web Vitals", "A11y"],
    icon: "sparkles",
  },
];