import { getPlants } from "./plants.js";
import { filteres } from "./filters.js";
import { total } from "./dashboard.js";
import { showcontext } from "./crud.js";


const container = document.getElementById("plants-container");
const vois = document.getElementById("vois");

// Afficher les plantes
export function affichage(end, plantes) {

    container.innerHTML = "";

    for (let i = 0; i < plantes.length; i++) {

        if (i > end) break;

        container.innerHTML += `
            <div class="flex flex-col gap-1 py-4 px-2 bg-green-300 rounded-xl">

                <img 
                    src="${plantes[i].image || ""}"
                    alt="${plantes[i].name || "Plante"}"
                    class="w-full h-64 object-cover">

                <div class="flex flex-col px-2 py-1 lg:flex-row lg:justify-between lg:px-4 lg:py-2 lg:gap-4">

                    <div>
                        <h2 class="text-lg">${plantes[i].name}</h2>
                        <h3 class="text-sm">${plantes[i].category}</h3>
                    </div>

                    <div class="italic text-lg">

                        ${plantes[i].price} DH
                    </div>
                   


                </div>
                <div class="text-lg px-4 py-2">
                    Quantity  ${plantes[i].quantity}</div>
                    <div class="flex lg:flex-row flex-col lg:justify-between px-4 py-3">
                    <div class=" text-white px-2 py-2 bg-green-500 hover:bg-green-800 rounded-xl ">Modiefier</div>
                    <div class=" text-white px-2 py-2 bg-red-500  hover:bg-red-800 rounded-xl">annuler</div>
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

    const plantes = await getPlants();
    console.log("Plantes chargées :", plantes);

    if (!Array.isArray(plantes)) {
        console.error("Les données ne sont pas un tableau !");
        return;
    }

    affichage(5, plantes);

    filteres(plantes, affichage, vois);
total(plantes)
showcontext()
}

init();