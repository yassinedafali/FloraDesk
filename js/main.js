import { getPlants } from "./plants.js";
import { filteres } from "./filters.js";
import { total } from "./dashboard.js";
import { initModal } from "./crud.js";
import { initMeteo } from "./weather.js";
import { affichage } from "./render.js";


const container = document.getElementById("plants-container");
const vois = document.getElementById("vois");

// Afficher les plantes


// Initialisation
async function init() {

   let plantes = await getPlants();
    console.log("Plantes chargées :", plantes);

    affichage(5, plantes);


    filteres(plantes, affichage, vois);
total(plantes)

initMeteo();
initModal(plantes, affichage, total);

}

init();