
const url = "./plants.json";

export async function getPlants() {
    try {
        const savedPlants = localStorage.getItem("plants");

        if (savedPlants !== null) {
            const plantes = JSON.parse(savedPlants);

            if (Array.isArray(plantes)) {
                return plantes;
            }
        }

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Erreur lors du chargement des plantes");
        }

        const data = await response.json();

        localStorage.setItem("plants", JSON.stringify(data.plants));

        return data.plants;

    } catch (error) {
        console.error("Erreur :", error);
        return [];
    }
}


