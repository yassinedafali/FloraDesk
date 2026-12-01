const url = "./plants.json";
export async function getPlants() {
    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Erreur lors du chargement des plantes");
        }

        const data = await response.json();

        console.log(data);

        return data.plants;

    } catch (error) {
        console.error("Erreur :", error);
        return [];
    }
}
