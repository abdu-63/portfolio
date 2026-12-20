# Mouvement : état réel et recettes

Source : `src/index.css` (`--ease`, transitions, keyframes), `src/components/*.tsx` (`framer-motion`), `index.html`. Aucun `MotionConfig` ni `useReducedMotion` n'est utilisé dans le code actuel.

## 1. Tokens et durées en place

- **Courbe de référence** : `--ease: cubic-bezier(0.16, 1, 0.3, 1)` (départ rapide, arrivée douce). Utilisée en CSS et en JS sous la forme `ease: [0.16, 1, 0.3, 1]`.
- **Transitions CSS** : 0.2 s (couleur, bordure, fond, padding), 0.25 s (carte dépôt, recherche, focus), 0.3 s (fond du body, opacité du manifeste), 0.35 s (couverture, maquette, ombre).
- **Entrées framer-motion** : 0.5 s (blocs et sections), 0.6 s (paragraphes Hey, manifeste, étoiles), 0.7 s (titre hero), 0.8 s (portrait, avec délai 0.3 s).
- **Micro-interactions** : dropdown 0.2 s, modale 0.25 s, toast 0.3 s (pas de `AnimatePresence` autour du toast, donc pas de sortie animée).
- **Hovers framer-motion** : portrait `scale 1.04`, cartes dépôt `y: -5`, cartes témoignage `y: -8, scale: 1.02`.

## 2. Inventaire du mouvement actuel

| Élément | Déclencheur | Mouvement | Durée / easing | Statut cible |
| --- | --- | --- | --- | --- |
| `.hero-giant-title` | Montage | opacity 0→1, y 30→0 | 0.7 s, `--ease` | Conserver |
| `.hero-portrait-card` | Montage + hover | opacity/y 40→0, hover scale 1.04 | 0.8 s délai 0.3 s ; hover sans durée explicite | Retirer le hover s'il n'y a pas d'action (UX-07) |
| `.hero-3d-star` / `.hero-3d-bolt` | Boucle infinie | y ±6 px, rotation ±4 à 5°, repeat Infinity | 4 à 6 s, easeInOut | Boucle à retirer ou geler (MOTION 2) |
| `.hey-section` | whileInView (once) | opacity 0→1, y 40→0 | 0.6 s, `--ease` | Conserver |
| `.manifesto-word` | Scroll | opacité 0.2→1 par mot | `useScroll` offsets `["start 0.65", "end 0.25"]`, `useTransform` | Conserver, ajouter le fallback mouvement réduit |
| Sections services / projets / témoignages / à propos / contact | whileInView (once) | opacity 0→1, y ou x 20–40→0 | 0.4 à 0.6 s, délais `idx * 0.08` (plafonné 0.3 s) | Conserver sobrement ; pas de nouveau stagger systématique |
| `.navbar-menu-dropdown` | Clic menu | opacity, y -12→0, scale 0.96→1 | 0.2 s, `--ease` | Conserver |
| `.modal-content` | Ouverture modale | opacity, scale 0.95→1, y 20→0 | 0.25 s, `--ease` | Conserver |
| `.toast` | Copie email | opacity, y 20→0 | 0.3 s (pas de sortie animée) | Ajouter une sortie propre ou laisser disparaître sans secousse |
| `.status-dot-ping` | Boucle CSS | scale 1→2.2, opacity 0.75→0 | 2 s infinie | Boucle à retirer ou geler (MOTION 2) |
| Couvertures et maquettes | Hover | translation Y -8 px / -4 px, ombre, `scale(1.03–1.05)` interne | 0.25 à 0.35 s | Conserver |
| Lignes services | Hover | fond `--bg-card-hover`, `padding-left: 20px` | 0.2 s | Retirer le hover si la ligne ne fait rien (UX-07) |

## 3. Règles pour tout nouveau mouvement

1. **Une intention par mouvement** : révéler, confirmer une pression, guider l'attention, informer d'un chargement. Si l'intention ne tient pas en une phrase, ne pas animer.
2. **Pas de nouvelle boucle infinie.** Les animations en continu existantes (étoile, éclair, point de statut) sont une dette : quand on touche ces zones, les figer ou les retirer. Aucune nouvelle boucle, aucun pulse décoratif.
3. **Durées** : 0.15 à 0.25 s pour les micro-réponses (pression, hover, dropdown), 0.3 à 0.5 s pour les entrées de section, maximum 0.8 s pour un élément spectaculaire du hero. Pas d'animation de plus d'une seconde.
4. **Propriétés** : `transform` et `opacity` uniquement. Éviter d'animer `width`, `height`, `top`, `left`, `box-shadow` si possible ; pour une ombre, la faire apparaître par opacité ou pseudo-élément.
5. **Déclencheur** : l'action (pression, clic, focus) ou l'entrée dans le viewport une seule fois (`viewport={{ once: true }}`). Pas d'animation qui se rejoue à chaque scroll.
6. **Respect du mouvement réduit** :
   - CSS : la règle globale `@media (prefers-reduced-motion: reduce)` ramène les durées d'animation et de transition à 0.01 ms, les itérations à 1 et `scroll-behavior` à auto.
   - JS : ajouter `MotionConfig reducedMotion="user"` autour de l'application ou utiliser `useReducedMotion()` pour ne pas lancer les boucles, le manifeste et les entrées.
7. **Pas de décalage artificiel** : les délais en stagger sont plafonnés (actuellement 0.3 s max). Un nouvel élément ne doit pas retarder la lecture de l'action principale.
8. **Aucun son ni haptique** sur le web.

## 4. Recettes

### Entrée de section sobre
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
>
```
Réserver aux sections et aux blocs clés ; ne pas envelopper chaque carte individuellement avec un délai cumulé.

### Mouvement réduit global
```tsx
import { MotionConfig } from "framer-motion";

<MotionConfig reducedMotion="user">{/* contenu de l'app */}</MotionConfig>
```
Placer dans `App.tsx` autour des providers ou dans `main.tsx`. Compléter par `const reduce = useReducedMotion();` pour les boucles éventuelles.

### Confirmation de copie ou d'envoi
Préférer un changement d'état immédiat et lisible (libellé « Copié ! », `role="status"`) à une animation longue. Une apparition de toast de 0.2 à 0.3 s suffit ; pas de rebond ni de scale.

### Modale et couches
Conserver `AnimatePresence` pour la modale et le dropdown, durée ≤ 0.25 s, pas de spring visible sur une modale d'information. Si un ressort est introduit pour un geste direct, rester sur des ressorts critiques (`stiffness` élevé, `damping` fort) et tester le reduced motion.

## 5. Vérification

- Émuler `prefers-reduced-motion: reduce` dans Chromium et recharger : aucune boucle, aucune entrée animée, le manifeste doit être lisible immédiatement.
- Vérifier que la modale et le dropdown s'ouvrent et se ferment sans laisser de `pointer-events` bloqués.
- Vérifier qu'aucune animation ne dépasse 0.8 s et qu'aucune boucle n'a été ajoutée (`rg -n 'Infinity|repeat' src`).
- Vérifier que les animations ne provoquent pas de débordement horizontal à 375 px.
