// L'adresse des données. Jeudi, on la remplacera par l'adresse de l'API.
const DATA_URL = "/data/nichoirs.json";

// Exemple 1 : un bouton qui compte les clics
let compteur = 0;

const bouton = document.createElement("button");
bouton.textContent = "J'ai vu un oiseau : 0";
bouton.addEventListener("click", () => {
  compteur++;
  bouton.textContent = `J'ai vu un oiseau : ${compteur}`;
});
document.querySelector("#boutons").append(bouton);

// Exemple 2 : récupérer les données avec fetch et les afficher
async function afficherNichoirs() {
  const reponse = await fetch(DATA_URL);
  const nichoirs = await reponse.json();
  console.log(nichoirs); // F12 → Console pour voir toutes les données

  const liste = document.querySelector("#liste");
  for (const nichoir of nichoirs) {
    liste.innerHTML += `<p>${nichoir.nom}</p>`;
  }
}

afficherNichoirs();
