# nichoir.front

Le squelette du site des nichoirs connectés de l'école.

## Démarrer

1. Récupérez le projet : `git clone <adresse du dépôt>`, ou sur GitHub **Code → Download ZIP**.
2. Ouvrez le dossier `nichoir.front` dans VS Code.
3. Clic droit sur `index.html` → **Open with Live Server**.

> Sans Live Server, `fetch()` ne fonctionne pas : il faut ouvrir le site par Live Server, pas en double-cliquant sur le fichier.

## Le dossier

```
nichoir.front/
├── index.html          la page d'accueil (elle reste à la racine)
├── htmls/              les autres pages
│   ├── nichoirs.html
│   └── photos.html
├── styles/style.css    le CSS de tout le site
├── scripts/main.js     le JavaScript : fetch, cartes, photos, boutons
└── data/nichoirs.json  les données (en attendant l'API)
```

## À faire

- Choisir le nom du site et l'écrire dans le `<header>` de chaque page.
- Mettre le logo et les couleurs de l'école (début de `styles/style.css`).
- Remplir les URL des photos dans `data/nichoirs.json`.
- Écrire les crédits du groupe dans le `<footer>`.
- Ajouter vos idées : plan de l'école avec les nichoirs, tri par date, mode nuit…

## Jeudi

On remplace `DATA_URL` au début de `scripts/main.js` par l'adresse de l'API. Rien d'autre ne change.
