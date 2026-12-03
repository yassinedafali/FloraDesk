
export function filteres(plantes, affichage, vois) {

    const search = document.getElementById("chercheplantes");
    const filter = document.getElementById("filter-container");
    const tri = document.getElementById("Tri-plantes");

    // Obtenir les catégories uniques
    function filtraje() {

        let result = plantes.map(e => e.category);

        result = [...new Set(result)];

        filter.innerHTML = `<option value="">Toutes les catégories</option>`;

        for (let i = 0; i < result.length; i++) {

            let option = new Option(result[i], result[i]);

            filter.appendChild(option);
        }
    }

    // Filtrer, rechercher et trier
    function filters() {

        let recherche = search.value.trim().toLowerCase();
        let value = filter.value;

        // Recherche + catégorie

        let resultats = plantes.filter(e => {

            let matchSearch =
                e.name.toLowerCase().includes(recherche) ||
                (e.scientificName || "").toLowerCase().includes(recherche);

            let matchCategory =
                value === "" || value === e.category;



            return matchSearch && matchCategory;


            
        });

        // Tri
        if (tri.value === "A-Z") {
            resultats.sort((a, b) => a.name.localeCompare(b.name));
        }

        else if (tri.value === "Z-A") {
            resultats.sort((a, b) => b.name.localeCompare(a.name));
        }

        else if (tri.value === "price-croissant") {
            resultats.sort((a, b) => a.price - b.price);
        }

        else if (tri.value === "price-decroissant") {
            resultats.sort((a, b) => b.price - a.price);
        }

        else if (tri.value === "QuantitéC") {
            resultats.sort((a, b) => a.quantity - b.quantity);
        }

        else if (tri.value === "QuantitéD") {
            resultats.sort((a, b) => b.quantity - a.quantity);
        }

        // Affichage
        if (vois.value === "voistout") {
            affichage(resultats.length - 1, resultats);
        }

        else {
            affichage(5, resultats);
        }
    }

    // Initialiser les catégories
    filtraje();

    // Événements
    search.addEventListener("input", filters);
    filter.addEventListener("change", filters);
    vois.addEventListener("change", filters);
    tri.addEventListener("change", filters);

}

    

