
let ajouter = document.getElementById("ajouter");
let close = document.getElementById("close-modal");
let modal = document.getElementById("modal");
let add = document.getElementById("add-plant");

let container = document.getElementById("plants-container");

// Inputs
let name = document.getElementById("name");
let scientificName = document.getElementById("scientificName");
let category = document.getElementById("category");
let exposition = document.getElementById("exposition");
let watering = document.getElementById("watering");
let quantity = document.getElementById("quantity");
let price = document.getElementById("price");
let image = document.getElementById("image");

// Error messages
let erourname = document.getElementById("erour-name");
let erourscientificName = document.getElementById("erour-scientificName");
let erourcategory = document.getElementById("erour-category");
let erourexposition = document.getElementById("erour-exposition");
let erourwatering = document.getElementById("erour-watering");
let erourquantity = document.getElementById("erour-quantity");
let erourprice = document.getElementById("erour-price");
let erourimage = document.getElementById("erour-image");

// Data
let plantesActuelles = [];
let afficherPlantes;
let actualiserDashboard;
let indexModification = null;

// Regex
const regex = {
    name: /^[A-Za-zÀ-ÿ\s'-]{2,60}$/,
    scientificName: /^$|^[A-Za-zÀ-ÿ\s'-]{3,60}$/,
    price: /^[0-9]+(\.[0-9]{1,2})?$/,
    quantity: /^[0-9]+$/,
    image: /^$|^https?:\/\/.+$/
};

// Open modal
function openmodal() {
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.classList.add("overflow-hidden");
}

// Reset errors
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

// Reset form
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

// Close modal
function closemodal() {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.classList.remove("overflow-hidden");

    clearvalue();
    clearErrors();

    indexModification = null;
    add.textContent = "Ajouter";
}

// Validation
function validerInputs() {
    clearErrors();

    let valide = true;

    if (!regex.name.test(name.value.trim())) {
        erourname.textContent = "Nom invalide.";
        valide = false;
    }

    if (!regex.scientificName.test(scientificName.value.trim())) {
        erourscientificName.textContent = "Nom scientifique invalide.";
        valide = false;
    }

    if (category.value.trim() === "") {
        erourcategory.textContent = "La catégorie est obligatoire.";
        valide = false;
    }

    if (exposition.value.trim() === "") {
        erourexposition.textContent = "L'exposition est obligatoire.";
        valide = false;
    }

    if (watering.value.trim() === "") {
        erourwatering.textContent = "L'arrosage est obligatoire.";
        valide = false;
    }

    if (!regex.quantity.test(quantity.value)) {
        erourquantity.textContent = "Quantité invalide.";
        valide = false;
    }

    if (!regex.price.test(price.value)) {
        erourprice.textContent = "Prix invalide.";
        valide = false;
    }

    if (!regex.image.test(image.value.trim())) {
        erourimage.textContent = "URL de l'image invalide.";
        valide = false;
    }

    return valide;
}

// Add or modify plant
function ajouterPlante(e) {
    e.preventDefault();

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

    if (indexModification !== null) {
        // Modify
        plantesActuelles[indexModification] = {
            ...plantesActuelles[indexModification],
            ...plante
        };
    } else {
        // Add
        plante.id = Date.now();
        plantesActuelles.push(plante);
    }

    // Save data
    localStorage.setItem("plants", JSON.stringify(plantesActuelles));

    // Update display and dashboard
    afficherPlantes(plantesActuelles.length - 1, plantesActuelles);
    actualiserDashboard(plantesActuelles);

    closemodal();
}

// Modify plant
function modifierPlante() {
    container.addEventListener("click", (e) => {
        const bouton = e.target.closest(".modifier");

        if (!bouton) return;

        let id = Number(bouton.dataset.id);

        indexModification = plantesActuelles.findIndex(
            plante => plante.id === id
        );

        if (indexModification === -1) return;

        let plante = plantesActuelles[indexModification];

        name.value = plante.name;
        scientificName.value = plante.scientificName;
        category.value = plante.category;
        exposition.value = plante.exposition;
        watering.value = plante.watering;
        quantity.value = plante.quantity;
        price.value = plante.price;
        image.value = plante.image;

        clearErrors();

        add.textContent = "Modifier";

        openmodal();
    });
}

// Delete plant
function annulerplante() {
    container.addEventListener("click", (e) => {
        const bouton = e.target.closest(".annuler");

        if (!bouton) return;

        let id = Number(bouton.dataset.id);

        let confirmation = confirm(
            "Voulez-vous vraiment supprimer cette plante ?"
        );

        if (!confirmation) return;

        let index = plantesActuelles.findIndex(
            plante => plante.id === id
        );

        if (index === -1) return;

        plantesActuelles.splice(index, 1);

        localStorage.setItem(
            "plants",
            JSON.stringify(plantesActuelles)
        );

        afficherPlantes(plantesActuelles.length - 1, plantesActuelles);
        actualiserDashboard(plantesActuelles);
    });
}

// Initialize CRUD
export function initModal(plantes, affichage, total) {
    plantesActuelles = plantes;
    afficherPlantes = affichage;
    actualiserDashboard = total;

    ajouter.addEventListener("click", () => {
        clearvalue();
        clearErrors();

        indexModification = null;
        add.textContent = "Ajouter";

        openmodal();
    });

    close.addEventListener("click", closemodal);

    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            closemodal();
        }
    });

    add.addEventListener("click", ajouterPlante);

    modifierPlante();
    annulerplante();
}
