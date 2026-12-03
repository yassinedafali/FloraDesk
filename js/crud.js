
let ajouter = document.getElementById("ajouter");
let close = document.getElementById("close-modal");
let modal = document.getElementById("modal");
let add = document.getElementById("add-plant");

let name = document.getElementById("name");
let scientificName = document.getElementById("scientificName");
let category = document.getElementById("category");
let exposition = document.getElementById("exposition");
let watering = document.getElementById("watering");
let quantity = document.getElementById("quantity");
let price = document.getElementById("price");
let image = document.getElementById("image");

let erourname = document.getElementById("erour-name");
let erourscientificName = document.getElementById("erour-scientificName");
let erourcategory = document.getElementById("erour-category");
let erourexposition = document.getElementById("erour-exposition");
let erourwatering = document.getElementById("erour-watering");
let erourquantity = document.getElementById("erour-quantity");
let erourprice = document.getElementById("erour-price");
let erourimage = document.getElementById("erour-image");

// Variables pour recevoir les données de main.js
let plantesActuelles = [];
let afficherPlantes;
let actualiserDashboard;

// REGEX
const regex = {
    name: /^[A-Za-zÀ-ÿ\s'-]{2,60}$/,
    scientificName: /^$|^[A-Za-z -]{3,60}$/,
    price: /^[0-9]+(\.[0-9]{1,2})?$/,
    quantity: /^[0-9]+$/,
    image: /^$|^https?:\/\/.+$/
};

// OPEN MODAL
export function openmodal() {
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.classList.add("overflow-hidden");
}

// CLOSE MODAL
export function closemodal() {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.classList.remove("overflow-hidden");
}

// CLEAR VALUES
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

// CLEAR ERRORS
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

// VALIDATION
function validerInputs() {

    clearErrors();

    let valid = true;

    if (!regex.name.test(name.value.trim())) {
        erourname.textContent = "Nom invalide.";
        valid = false;
    }

    if (!regex.scientificName.test(scientificName.value.trim())) {
        erourscientificName.textContent = "Nom scientifique invalide.";
        valid = false;
    }

    if (category.value.trim() === "") {
        erourcategory.textContent = "Veuillez saisir une catégorie.";
        valid = false;
    }

    if (exposition.value.trim() === "") {
        erourexposition.textContent = "Veuillez saisir une exposition.";
        valid = false;
    }

    if (watering.value.trim() === "") {
        erourwatering.textContent = "Veuillez saisir un arrosage.";
        valid = false;
    }

    if (
        quantity.value === "" ||
        !regex.quantity.test(quantity.value)
    ) {
        erourquantity.textContent = "Quantité invalide.";
        valid = false;
    }

    if (
        price.value === "" ||
        !regex.price.test(price.value) ||
        Number(price.value) <= 0
    ) {
        erourprice.textContent = "Le prix doit être supérieur à 0.";
        valid = false;
    }

    if (!regex.image.test(image.value.trim())) {
        erourimage.textContent = "URL image invalide.";
        valid = false;
    }

    return valid;
}

// ADD PLANT
function ajouterPlante(e) {

    e.preventDefault();


    if (!validerInputs()) {
        return;
    }

    let nouvellePlante = {
        id: Date.now(),
        name: name.value.trim(),
        scientificName: scientificName.value.trim(),
        category: category.value.trim(),
        exposition: exposition.value.trim(),
        watering: watering.value.trim(),
        quantity: Number(quantity.value),
        price: Number(price.value),
        image: image.value.trim()
    };

    // Ajouter la nouvelle plante dans le tableau
    plantesActuelles.push(nouvellePlante);

    // Sauvegarder dans localStorage
    localStorage.setItem("plants", JSON.stringify(plantesActuelles));

    // Actualiser l'affichage
    afficherPlantes(plantesActuelles.length - 1, plantesActuelles);

    // Actualiser le dashboard
    actualiserDashboard(plantesActuelles);

    m
    clearvalue();
    clearErrors();

    closemodal();

    console.log("Nouvelle liste :", plantesActuelles);
}

// INITIALISATION
export function initModal(plantes, affichage, total) {

    plantesActuelles = plantes;
    afficherPlantes = affichage;
    actualiserDashboard = total;

    ajouter.addEventListener("click", openmodal);

    close.addEventListener("click", closemodal);

    modal.addEventListener("click", e => {
        if (e.target === modal) {
            closemodal();
        }
    });

    add.addEventListener("click", ajouterPlante);
}




