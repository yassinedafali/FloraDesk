
let ajouter = document.getElementById("ajouter");
let close = document.getElementById("close-modal");
let modal = document.getElementById("modal");
let add = document.getElementById("add-plant");

let container = document.getElementById("plants-container");

let name = document.getElementById("name");
let scientificName = document.getElementById("scientificName");
let category = document.getElementById("category");
let exposition = document.getElementById("exposition");
let watering = document.getElementById("watering");
let quantity = document.getElementById("quantity");
let price = document.getElementById("price");
let image = document.getElementById("image");

// Messages d'erreur
let erourname = document.getElementById("erour-name");
let erourscientificName = document.getElementById("erour-scientificName");
let erourcategory = document.getElementById("erour-category");
let erourexposition = document.getElementById("erour-exposition");
let erourwatering = document.getElementById("erour-watering");
let erourquantity = document.getElementById("erour-quantity");
let erourprice = document.getElementById("erour-price");
let erourimage = document.getElementById("erour-image");

let modaltit = document.getElementById("tite-ajouter");
let modaltext = document.getElementById("text-ajouter");



let plantesActuelles = [];
let afficherPlantes;
let actualiserDashboard;

let indexModification = null;




const regex = {
    name: /^[A-Za-zÀ-ÿ\s'-]{2,60}$/,
    scientificName: /^$|^[A-Za-zÀ-ÿ -]{3,60}$/,
    price: /^[0-9]+(\.[0-9]{1,2})?$/,
    quantity: /^[0-9]+$/,
    image: /^$|^https?:\/\/.+$/
};



function openmodal() {
    modal.classList.remove("hidden");
    modal.classList.add("flex");

    document.body.classList.add("overflow-hidden");
}

function closemodal() {
    modal.classList.add("hidden");
    modal.classList.remove("flex");

    document.body.classList.remove("overflow-hidden");

    clearvalue();
    clearErrors();

    indexModification = null;

    add.textContent = "Ajouter";
    modaltit.textContent = "Ajouter une plante";
    modaltext.textContent = "Ajouter une nouvelle plante";
}



function clearvalue() {
    name.value = "";
    scientificName.value = "";
    category.value = "";
    exposition.value = "";
    watering.value = "";
    quantity.value = "";
    price.value = "";
    image.value = "";
}

function clearErrors() {
    erourname.textContent = "";
    erourscientificName.textContent = "";
    erourcategory.textContent = "";
    erourexposition.textContent = "";
    erourwatering.textContent = "";
    erourquantity.textContent = "";
    erourprice.textContent = "";
    erourimage.textContent = "";
}


function validerInputs() {
    clearErrors();

    let valide = true;

    if (!regex.name.test(name.value.trim())) {
        erourname.textContent = "Nom invalide";
        valide = false;
    }

    if (!regex.scientificName.test(scientificName.value.trim()) ||scientificName.value.trim() === "") {
        erourscientificName.textContent = "Nom scientifique invalide";
        valide = false;
    }

    if (category.value.trim() === "") {
        erourcategory.textContent = "Catégorie obligatoire";
        valide = false;
    }

    if (exposition.value.trim() === "") {
        erourexposition.textContent = "Exposition obligatoire";
        valide = false;
    }

    if (watering.value.trim() === "") {
        erourwatering.textContent = "Arrosage obligatoire";
        valide = false;
    }

    if (
        quantity.value.trim() === "" ||
        !regex.quantity.test(quantity.value)
    ) {
        erourquantity.textContent = "Quantité invalide";
        valide = false;
    }

    if (
        price.value.trim() === "" ||
        !regex.price.test(price.value) ||
        Number(price.value) <= 0
    ) {
        erourprice.textContent = "Prix invalide";
        valide = false;
    }

    if (!regex.image.test(image.value.trim())) {
        erourimage.textContent = "URL image invalide";
        valide = false;
    }

    return valide;
}


function actualiserInterface() {

    // Sauvegarder les données
    localStorage.setItem(
        "plants",
        JSON.stringify(plantesActuelles)
    );

    // Réafficher les plantes
    afficherPlantes(
        plantesActuelles.length - 1,
        plantesActuelles
    );

    // Actualiser les KPIs
    actualiserDashboard(plantesActuelles);
}



function ajouterPlante(e) {


    if (!validerInputs()) return;

    let plante = {
        name: name.value.trim(),
        scientificName: scientificName.value.trim(),
        category: category.value.trim(),
        exposition: exposition.value.trim(),
        watering: watering.value.trim(),
        quantity: Number(quantity.value),
        price: Number(price.value),
        image: image.value.trim()
    };

    // MODIFIER
    if (indexModification !== null) {

        plantesActuelles[indexModification] = {
            ...plantesActuelles[indexModification],
            ...plante
        };

    } 
    
    // AJOUTER
    else {

        plante.id = Date.now();

        plantesActuelles.push(plante);
    }

    actualiserInterface();

    closemodal();
    location.reload();
}


function modifierPlante() {


    

    container.addEventListener("click", (e) => {

        const bouton = e.target.closest(".modifier");

        if (!bouton) return;

        let id = bouton.dataset.id;

        indexModification = plantesActuelles.findIndex(
            plante => String(plante.id) === String(id)
        );

        if (indexModification === -1) return;

        let plante = plantesActuelles[indexModification];

        // Remplir le formulaire
        name.value = plante.name || "";
        scientificName.value = plante.scientificName || "";
        category.value = plante.category || "";
        exposition.value = plante.exposition || "";
        watering.value = plante.watering || "";
        quantity.value = plante.quantity;
        price.value = plante.price;
        image.value = plante.image || "";

        clearErrors();

        add.textContent = "Modifier";
        modaltit.textContent = "Modifier la plante";
        modaltext.textContent = "Modifier les informations de la plante";

        openmodal();
      
    });
}



function annulerPlante() {

    container.addEventListener("click", (e) => {

        const bouton = e.target.closest(".annuler");

        if (!bouton) return;

        let id = bouton.dataset.id;

        let confirmation = confirm(
            "Voulez-vous vraiment supprimer cette plante ?"
        );

        if (!confirmation) return;

        let index = plantesActuelles.findIndex(
            plante => String(plante.id) === String(id)
        );

        if (index === -1) return;

        plantesActuelles.splice(index, 1);

        actualiserInterface();
        
    });
}




export function initModal(plantes, affichage, total) {

    plantesActuelles = plantes;

    afficherPlantes = affichage;

    actualiserDashboard = total;

    // Ouvrir modal pour ajouter
    ajouter.addEventListener("click", () => {

        clearvalue();
        clearErrors();

        indexModification = null;

        add.textContent = "Ajouter";
        modaltit.textContent = "Ajouter une plante";
        modaltext.textContent = "Ajouter une nouvelle plante";

        openmodal();
    });

    // Fermer modal
    close.addEventListener("click", closemodal);

    // Fermer avec le fond
    modal.addEventListener("click", (e) => {

        if (e.target === modal) {
            closemodal();
        }

    });

    // Ajouter / Modifier
    add.addEventListener("click", ajouterPlante );

    // Events des Cards
    modifierPlante();
    annulerPlante();
}
