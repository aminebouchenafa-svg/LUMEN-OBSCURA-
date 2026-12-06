# Lumen Obscura · La bibliothèque interactive

Une bibliothèque qu'on visite comme un lieu.

- **Lumen Obscura** : un quartier la nuit, sous la pluie et les néons. Au centre, un kiosque
  avec un présentoir par cycle (L'Esprit, Le Vivant, La Terre, Le Cosmos, Le Corps,
  L'Histoire, La Matière, Les Guerres).
- **Nūr ʿalā Nūr** : un palais aux arcades, au zellige et aux lanternes. L'échoppe du marchand
  a une niche par cycle (Les Signes).

On passe d'un monde à l'autre par le portail en bas de la scène. Un clic sur un présentoir
ouvre ses livres. Un clic sur un livre ouvre sa fiche, d'où l'on peut le **lire directement**
ou **télécharger le PDF**. La loupe en haut à droite cherche dans tous les mondes. Le
haut-parleur active une ambiance sonore (pluie, ou fontaine et bourdon dans le palais).

## Ouvrir l'application

Le site est fait de fichiers statiques (HTML, CSS, JavaScript) : il n'y a rien à installer.

- **En ligne (recommandé)** : activer GitHub Pages sur ce dépôt
  (*Settings → Pages → Deploy from a branch*, choisir la branche et le dossier `/`).
- **Sur un ordinateur** : dans ce dossier, lancer `python3 -m http.server`, puis ouvrir
  <http://localhost:8000>. (Ouvrir `index.html` par double-clic affiche les décors, mais la
  liseuse a besoin d'un petit serveur.)

## Ajouter un livre

1. Déposer le PDF dans `livres/lumen-obscura/` (ou `livres/nur-ala-nur/`).
2. Créer sa couverture : `./outils/couvertures.sh`
   (ou déposer soi-même une image `couvertures/<nom-du-pdf>.jpg`).
3. Ajouter une entrée dans `js/data.js`, dans la liste `livres` du bon monde :

```js
{ vol: 39, titre: "Titre du volume", cycle: "cosmos", fichier: "LUMEN_OBSCURA_Vol39_Nom_du_fichier",
  accroche: "La phrase de couverture.",
  resume: "Deux ou trois phrases de présentation." },
```

`fichier` est le nom du PDF sans `.pdf`. `cycle` est l'identifiant d'un présentoir.
On peut ajouter `edition: "Édition limitée"` pour les éditions spéciales.

## Ajouter un thème ou un monde

- **Thème** : ajouter une entrée dans `cycles` du monde (`id`, `nom`, `couleur`, `icone`, `description`).
  Icônes disponibles : `esprit`, `vivant`, `terre`, `cosmos`, `corps`, `histoire`, `matiere`, `guerres`, `signes`.
- **Monde** : copier un bloc de monde dans `js/data.js`, lui donner un `id`, un `dossier`, et un
  `decor` : `"neon"` (quartier sous la pluie) ou `"palais"` (palais oriental). Un portail vers ce
  monde apparaît automatiquement dans les autres. Pour un décor entièrement nouveau, ajouter une
  fonction dans `js/scenes.js`.

## Organisation

```
index.html            la page
css/style.css         les décors et l'interface
js/data.js            le catalogue (mondes, thèmes, livres)
js/scenes.js          le dessin des décors
js/app.js             navigation, liseuse, recherche, pluie, son
js/vendor/            pdf.js (Mozilla, licence Apache 2.0) pour lire les PDF
livres/               les PDF
couvertures/          les vignettes de couverture
outils/couvertures.sh fabrique les vignettes
```
