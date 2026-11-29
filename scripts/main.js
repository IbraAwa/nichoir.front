// Adresse des données.
// Aujourd'hui : le fichier local. Jeudi : l'adresse de l'API (ex. "https://…/nichoirs").
const DATA_URL = "/data/nichoirs.json";

// 1. Charger les données avec fetch()
async function chargerNichoirs() {
  try {
    const reponse = await fetch(DATA_URL);
    if (!reponse.ok) {
      throw new Error("Erreur " + reponse.status);
    }
    return await reponse.json();
  } catch (erreur) {
    console.error("Impossible de charger les nichoirs :", erreur);
    return [];
  }
}

// Petite aide : afficher une date "2026-12-04" en "04/12/2026"
function formaterDate(texte) {
  return new Date(texte).toLocaleDateString("fr-BE");
}

// 2. Afficher une carte par nichoir (dans <div id="liste">)
function afficherNichoirs(nichoirs) {
  const liste = document.querySelector("#liste");
  if (!liste) return; // cette page n'a pas de liste

  liste.innerHTML = "";
  for (const nichoir of nichoirs) {
    liste.innerHTML += `
      <article class="carte">
        <h3>${nichoir.nom}</h3>
        <p>${nichoir.description}</p>
        <p class="emplacement">${nichoir.emplacement.description}</p>
        <p class="date">Installé le ${formaterDate(nichoir.dateInstallation)}</p>
        <p class="compteur">${nichoir.photos.length} photo(s)</p>
      </article>`;
  }
}

// 3. Afficher toutes les photos (dans <div id="galerie">)
function afficherPhotos(nichoirs) {
  const galerie = document.querySelector("#galerie");
  if (!galerie) return; // cette page n'a pas de galerie

  galerie.innerHTML = "";
  for (const nichoir of nichoirs) {
    for (const photo of nichoir.photos) {
      if (!photo.url.startsWith("http")) continue; // URL pas encore remplie
      galerie.innerHTML += `
        <figure class="carte">
          <img src="${photo.url}" alt="${photo.description}">
          <figcaption>${nichoir.nom} · ${photo.description}</figcaption>
        </figure>`;
    }
  }
}

// 4. Exemple : créer un bouton en JavaScript
function creerBouton(texte, action) {
  const bouton = document.createElement("button");
  bouton.textContent = texte;
  bouton.classList.add("bouton");
  bouton.addEventListener("click", action);
  return bouton;
}

// Un bouton "Tous" + un bouton par nichoir, pour filtrer la liste
function creerFiltres(nichoirs) {
  const filtres = document.querySelector("#filtres");
  if (!filtres) return;

  filtres.innerHTML = "";
  filtres.appendChild(creerBouton("Tous", () => afficherNichoirs(nichoirs)));

  for (const nichoir of nichoirs) {
    const bouton = creerBouton(nichoir.nom, () => afficherNichoirs([nichoir]));
    filtres.appendChild(bouton);
  }
}

// Au chargement de la page
async function demarrer() {
  const nichoirs = await chargerNichoirs();
  afficherNichoirs(nichoirs);
  afficherPhotos(nichoirs);
  creerFiltres(nichoirs);
}

demarrer();
