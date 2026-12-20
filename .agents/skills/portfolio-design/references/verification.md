# Vérification et preuves

Commandes réelles du projet (`package.json`). Ne pas en inventer d'autres, ne pas lancer `npm run deploy` sans demande explicite (publication GitHub Pages).

## 1. Commandes

```bash
npm ci            # installe les dépendances si node_modules est absent (package-lock.json présent)
npm run lint      # oxlint, 0 erreur attendue
npm run build     # tsc -b && vite build, sortie dans dist/
npm run dev       # serveur Vite local
npm run preview   # prévisualise le build dans dist/
npm run deploy    # build + publication gh-pages : uniquement sur demande explicite
```

- `npm run lint` et `npm run build` doivent passer avant toute livraison. Si `node_modules` est absent ou si les commandes échouent pour une raison d'environnement, le dire honnêtement dans la réponse finale au lieu de prétendre que c'est vert.
- `npm run deploy` n'est jamais lancé par l'agent sans autorisation.
- Le site est servi sous le chemin `/portfolio/` (`vite.config.ts`). Vérifier que les nouveaux assets publics sortent avec ce préfixe dans `dist/` (`rg -n '/portfolio/' dist/index.html dist/assets`).

## 2. Contrôle visuel (obligatoire avant de dire terminé)

Largeurs à contrôler : **1440, 1024, 640, 375 px** (et 380 si une règle ≤ 380 est touchée). Pour chaque largeur :

- [ ] Aucun débordement horizontal (`scrollWidth <= innerWidth`), texte qui ne sort pas de son conteneur.
- [ ] Thème clair puis sombre : fond, encre, bordures et contrastes corrects ; aucune couleur en dur cassée par l'autre thème.
- [ ] Langue FR puis EN : aucun texte resté dans l'autre langue, aucun débordement dû à un libellé plus long.
- [ ] Titres, cartes, modale et formulaire restent lisibles et cliquables au doigt.
- [ ] Cibles tactiles ≥ 44 px (menu, actions du menu, fermeture de modale, clear de recherche, boutons).
- [ ] `prefers-reduced-motion: reduce` : plus aucune boucle (étoile, éclair, point de statut) ni entrée animée.
- [ ] Aucune erreur console ni image cassée sur les pages modifiées.

Il n'existe pas de script de capture dans le dépôt : utiliser l'outil navigateur de l'hôte ou Playwright s'il est disponible. Documenter les captures (largeur, thème, langue) dans la réponse.

## 3. Contrôles de code ciblés

```bash
# Couleurs codées en dur hors exceptions (couvertures, maquettes)
rg -n '#[0-9a-fA-F]{3,8}|rgba?\(' src/index.css src/components

# Textes potentiellement non traduits (chaînes JSX en dur)
rg -n '>[^<{]*[A-Za-zÀ-ÿ][^<{]*<' src/components

# Classes manquantes : comparer les classes du JSX et celles du CSS (script ci-dessous)
rg -n 'prefers-reduced-motion|Infinity|repeat' src

# Chemins publics
rg -n 'BASE_URL|"/[a-z0-9-]+\\.(png|jpg|svg)' src index.html
```

Script ponctuel pour repérer les classes utilisées dans le JSX sans règle CSS (adapter si besoin) :

```python
import re, pathlib
css = pathlib.Path('src/index.css').read_text()
defined = set(re.findall(r'\.([a-zA-Z][\w-]+)', css))
used = set()
for f in pathlib.Path('src').rglob('*.tsx'):
    text = f.read_text()
    for m in re.finditer(r'className=(?:"([^"]+)"|\{`([^`]+)`\})', text):
        raw = re.sub(r'\$\{[^}]*\}', ' ', m.group(1) or m.group(2) or '')
        used.update(re.findall(r'[a-zA-Z][\w-]+', raw))
print(sorted(used - defined))
```

## 4. Checklist de revue design (extraits des références)

- [ ] Tokens uniquement ; exceptions `cover-*`, maquettes et couleurs sémantiques justifiées (`design-direction.md`, `design-system.md`).
- [ ] Typographie : Clash Display pour les titres et les exceptions listées, Inter partout ailleurs ; aucun poids non chargé introduit.
- [ ] Aucune nouvelle boucle infinie, aucun glow, aucun emoji, aucune carte décorative ; verre et ombre dans leur plafond.
- [ ] Le contenu n'invente aucun chiffre, témoignage, note ou lien ; les stats et témoignages existants ne sont pas étendus sans source.
- [ ] Les états vide, chargement, erreur, succès et désactivé sont couverts quand la zone en a besoin.
- [ ] Le clavier fonctionne : Tab logique, `:focus-visible`, Échap ferme modale et menu, focus restitué.
- [ ] Les invariants de `data-states.md` §6 sont intacts (thème, langue, déduplication GitHub, modale, formulaire).
- [ ] Les fichiers hors périmètre (y compris modifications en cours dans le working tree) n'ont pas été touchés.

## 5. Format de réponse finale attendu

1. Fichiers modifiés et nature du changement.
2. Décisions prises (tokens, classes, comportements) et raisons courtes.
3. Commandes exécutées avec résultat (`lint`, `build`, `npm ci` si utilisé).
4. Vérifications visuelles effectuées (largeurs, thèmes, langues, états, clavier, mouvement réduit) et limites restantes.
5. Tout élément vérifié uniquement par lecture de code, clairement signalé comme tel.
