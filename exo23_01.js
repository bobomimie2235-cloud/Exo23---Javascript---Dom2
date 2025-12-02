// EXO 1 : modifier texte ID

const text = document.querySelector("#message");

text.textContent = "Bonjour le monde";

// EXO 2 : Modifier couleur texte

text.style.color = "blue";

// Exo 3 : Modifier texte Class

const infoTxt = document.querySelectorAll(".info");

infoTxt.forEach(infoTxt => {
infoTxt.textContent = "Modifié";
});

// NIVEAU INTERMEDIAIRE - DOM - LOGIQUE

// EXO 4 : Ajouter un élément à une liste :

const liste = document.querySelector("#liste");

const li = document.createElement("li");
li.textContent = "Elément ajouté";

liste.appendChild(li);

// EXO 5 : Supprimer un élément :

const supprTxt = document.querySelector("#a-supprimer");

supprTxt.remove();

// EXO 6 : Remplir une liste à partir d'un tableau :

const fruitsListe = document.querySelector("#liste-fruits");

let fruits = ["pomme", "banane", "orange"]

for(const fruit of fruits) {
    const li = document.createElement("li");
    li.textContent = fruit;
    fruitsListe.appendChild(li);
};

// EXO 7 : Ajouter des éléments avec condition

const listePair = document.querySelector("#liste-nombre");

let nombres = [3, 8, 12, 5, 2, 20, 54, 7];

for (const nombre of nombres) {
if(nombre % 2 === 0) {
    const li = document.createElement("li");
    li.textContent = nombre;
    listePair.appendChild(li);
}};


// EXO 8 : Générer une liste de nom formatés