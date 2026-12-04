import { getPlants } from "./plants.js";
import { filteres } from "./filters.js";
import { total } from "./dashboard.js";
import { initModal } from "./crud.js";



const container = document.getElementById("plants-container");
const vois = document.getElementById("vois");

// Afficher les plantes
export function affichage(end, plantes) {

    container.innerHTML = "";

    for (let i = 0; i < plantes.length; i++) {

        if (i > end) break;

        container.innerHTML += `
    <div class="flex flex-col bg-green-50 border border-green-200 rounded-2xl
                overflow-hidden shadow-sm hover:shadow-lg transition duration-300">

        <!-- Image -->
        <div class="w-full h-48 sm:h-56 lg:h-64 overflow-hidden">
            <img
                src="${plantes[i].image || ""}"
                alt="${plantes[i].name || "Plante"}"
                class="w-full h-full object-cover hover:scale-105 transition duration-300">
        </div>

        <!-- Informations -->
        <div class="flex flex-col gap-3 p-4 flex-1">

            <!-- Name and category -->
            <div>
                <h2 class="text-lg sm:text-xl font-semibold text-green-950">
                    ${plantes[i].name}
                </h2>

                <h3 class="text-sm text-green-700">
                    ${plantes[i].category}
                </h3>
            </div>

            <!-- Price -->
            <div class="flex justify-between items-center">
                <span class=" text-gray-600">Prix</span>

                <span class="font-bold text-lg">
                    ${plantes[i].price} DH
                </span>
            </div>

            <!-- Quantity -->
            <div class="flex justify-between items-center">
                <span class="text-sm text-gray-600">Quantity</span>

                <span class="font-semibold text-gray-800">
                    ${plantes[i].quantity}
                </span>
            </div>

            <!-- Buttons -->
            <div class="flex flex-col sm:flex-row gap-2 mt-auto pt-3">

                <button
                    type="button"
                    class="modifier flex-1 text-white bg-green-600
                           hover:bg-green-700 px-4 py-2.5 rounded-xl
                           transition duration-200"
                    data-id="${plantes[i].id}">
                    Modifier
                </button>

                <button
                    type="button"
                    class="annuler flex-1 text-white bg-red-500
                           hover:bg-red-600 px-4 py-2.5 rounded-xl
                           transition duration-200"
                    data-id="${plantes[i].id}">
                    Supprimer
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
initModal(plantes, affichage, total);

}

init();