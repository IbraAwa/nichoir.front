// L'adresse des données. Jeudi, on la remplacera par l'adresse de l'API.
const DATA_URL = "/data/nichoirs.json";

// Exemple 1 : récupérer les données avec fetch et les afficher
async function afficherNichoirs() {
  const reponse = await fetch(DATA_URL);
  const nichoirs = await reponse.json();
  console.log(nichoirs); // F12 → Console pour voir toutes les données

  const liste = document.querySelector("#liste");
  liste.innerHTML = "";
  for (const nichoir of nichoirs) {
    liste.innerHTML += `<p>${nichoir.nom}</p>`;
  }
}

// Exemple 2 : créer un bouton en JavaScript
const bouton = document.createElement("button");
bouton.textContent = "Recharger";
bouton.addEventListener("click", afficherNichoirs);
document.querySelector("#boutons").append(bouton);

afficherNichoirs();
