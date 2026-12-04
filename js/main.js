import { getPlants } from "./plants.js";
import { filteres } from "./filters.js";
import { total } from "./dashboard.js";
import { initModal } from "./crud.js";
import { initMeteo } from "./weather.js";



const container = document.getElementById("plants-container");
const vois = document.getElementById("vois");

// Afficher les plantes
export function affichage(end, plantes) {

    container.innerHTML = "";

    for (let i = 0; i < plantes.length; i++) {

        if (i > end) break;
        



container.innerHTML += `
    <div class="flex flex-col h-full w-full min-w-0
                gap-2 p-3 bg-green-300 rounded-xl"
         data-id="${plantes[i].id}">

        <img
            src="${plantes[i].image || ""}"
            alt="${plantes[i].name || "Plante"}"
            class="w-full h-52 sm:h-56 lg:h-60 object-cover rounded-lg">
          
            ${plantes[i].quantity<=5 ?`<h1 class="text-red-600 text-xl"> Stock Limité<i class="fa-solid fa-triangle-exclamation"></i></h1>`:"" }



        <div class="flex flex-col flex-1 px-2 py-2">

            <div class="min-h-16">
                <h2 class="text-lg font-medium break-words">
                    ${plantes[i].name}
                </h2>

                <h3 class="text-sm">
                    ${plantes[i].category}
                </h3>
            </div>

            <div class="italic text-lg mt-2">
                ${plantes[i].price} DH
            </div>

            <div class="text-lg px-1 py-3">
                Quantity ${plantes[i].quantity}
            </div>

            <div class="flex flex-col sm:flex-row gap-2 mt-auto pt-2">

                <button
                    type="button"
                    class="modifier flex-1 text-white px-2 py-2
                           bg-green-500 hover:bg-green-800
                           rounded-xl cursor-pointer"
                    data-id="${plantes[i].id}">
                    Modifier
                </button>

                <button
                    type="button"
                    class="annuler flex-1 text-white px-2 py-2
                           bg-red-500 hover:bg-red-800
                           rounded-xl cursor-pointer"
                    data-id="${plantes[i].id}">
                    Annuler
                </button>

            </div>

        </div>
    </div>
`;


    }

    if (plantes.length === 0) {
        container.innerHTML = `
            <p class="text-center text-gray-500 col-span-full">
                Aucune plante trouvée.
            </p>
        `;
    }
}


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