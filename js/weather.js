
const inputVille = document.querySelector("#search-meteo");
const btnMeteo = document.querySelector("#btn-meteo");

const nomVille = document.querySelector("#metoename");
const temperature = document.querySelector("#meteodegri");
const vent = document.querySelector("#metoeventre");
const precipitation = document.querySelector("#meteo-precipitation");

// Message
const message = document.createElement("p");
message.className = "text-sm mt-3 text-center";

if (btnMeteo) {
    btnMeteo.parentElement.insertAdjacentElement("afterend", message);
}

// 1. Réinitialiser les données affichées
function resetMeteo() {
    nomVille.textContent = "--";
    temperature.textContent = "-- °C";
    vent.textContent = "-- km/h";
    precipitation.textContent = "-- %";
}

// 2. Conseil pour les plantes
function getPlantAdvice(probability, temp) {

    if (probability > 80) {
        return "Pluie très probable. Suspendez l'arrosage et protégez les jeunes plants sensibles.";
    }

    if (probability > 60) {
        return "Forte probabilité de pluie. Évitez l'arrosage automatique et vérifiez le drainage.";
    }

    if (probability > 40) {
        return "Pluie possible. Réduisez l'arrosage et surveillez l'humidité du sol.";
    }

    if (probability > 20) {
        return "Risque faible à modéré. Continuez l'arrosage habituel selon les besoins des plantes.";
    }

    if (temp >= 30) {
        return "Température élevée : surveillez l'arrosage des plantes.";
    }

    if (temp <= 5) {
        return "Température basse : protégez les plantes sensibles au froid.";
    }

    return "Faible risque de pluie. Conditions favorables : continuez l'entretien habituel.";
}

// 3. Récupérer la météo
async function getMeteo(ville) {

    try {

        // Loading
        message.textContent = "Chargement de la météo...";
        message.className = "text-sm mt-3 text-center text-blue-600";

        btnMeteo.disabled = true;

        // Géolocalisation de la ville
        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(ville)}&count=1&language=fr&format=json`
        );

        if (!geoResponse.ok) {
            throw new Error("Erreur lors de la recherche de la ville.");
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("Ville introuvable. Vérifiez le nom de la ville.");
        }

        const city = geoData.results[0];

        const { latitude, longitude, name, country } = city;

        // Récupération de la météo
        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,weather_code&hourly=precipitation_probability&timezone=auto`
        );

        if (!weatherResponse.ok) {
            throw new Error("Impossible de récupérer la météo.");
        }

        const weatherData = await weatherResponse.json();

        const current = weatherData.current;
        const hourly = weatherData.hourly;

        if (!current || !hourly) {
            throw new Error("Les données météo sont indisponibles.");
        }

        // Trouver la probabilité de pluie de l'heure actuelle
        const heureActuelle = current.time.slice(0, 13);

        const index = hourly.time.findIndex(time =>
            time.startsWith(heureActuelle)
        );

        if (index === -1) {
            throw new Error("Impossible de récupérer les précipitations.");
        }

        const probability = hourly.precipitation_probability[index];

        // Afficher les données
        nomVille.textContent = `${name}, ${country}`;
        temperature.textContent = `${current.temperature_2m} °C`;
        vent.textContent = `${current.wind_speed_10m} km/h`;
        precipitation.textContent = `${probability} %`;

        // Conseil
        message.textContent = getPlantAdvice(
            probability,
            current.temperature_2m
        );

        message.className = " py-7 text-lg mt-3 text-center text-green-700 font-bold";

    } catch (error) {

        message.textContent = error.message;
        message.className = "text-sm mt-3 text-center text-red-600";

        resetMeteo();

    } finally {

        // Fin du chargement
        btnMeteo.disabled = false;

    }
}

// 4. Initialiser la météo
export function initMeteo() {

    if (!inputVille || !btnMeteo) return;

    // Recherche avec le bouton
    btnMeteo.addEventListener("click", () => {

        const ville = inputVille.value.trim();

        if (!ville) {

            message.textContent = "Veuillez saisir une ville.";
            message.className = "text-sm mt-3 text-center text-red-600";

            resetMeteo();

            return;
        }

        getMeteo(ville);

    });

    // Recherche avec Enter
    inputVille.addEventListener("keydown", (event) => {

        if (event.key === "Enter") {
            btnMeteo.click();
        }

    });

}
