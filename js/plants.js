
const url = "./plants.json";

export async function getPlants() {
    try {
        // 1. Vérifier localStorage
        const savedPlants = localStorage.getItem("plants");

        if (savedPlants !== null) {
            return JSON.parse(savedPlants);
        }

        // 2. Si localStorage est vide, fetch
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Erreur lors du chargement des plantes");
        }

        const data = await response.json();

        // 3. Sauvegarder dans localStorage
        localStorage.setItem("plants", JSON.stringify(data.plants));

        return data.plants;

    } catch (error) {
        console.error("Erreur :", error);
        return [];
    }
}

