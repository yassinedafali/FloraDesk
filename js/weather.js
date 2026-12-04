
const inputVille = document.querySelector("#search-meteo");
const btnMeteo = document.querySelector("#btn-meteo");

const nomVille = document.querySelector("#metoename");
const temperature = document.querySelector("#meteodegri");
const vent = document.querySelector("#metoeventre");
const precipitation = document.querySelector("#meteo-precipitation");

const message = document.createElement("p");
message.className = "text-sm mt-3 text-center";

if (btnMeteo) {
    btnMeteo.parentElement.insertAdjacentElement("afterend", message);
}

// 1. Description météo
function getWeatherDescription(code) {
    const descriptions = {
        0: "Ciel dégagé ☀️",
        1: "Principalement dégagé 🌤️",
        2: "Partiellement nuageux ⛅",
        3: "Couvert ☁️",
        45: "Brouillard 🌫️",
        48: "Brouillard givrant 🌫️",
        51: "Bruine légère 🌦️",
        53: "Bruine modérée 🌦️",
        55: "Bruine intense 🌧️",
        61: "Pluie légère 🌧️",
        63: "Pluie modérée 🌧️",
        65: "Pluie forte 🌧️",
        71: "Neige légère ❄️",
        73: "Neige modérée ❄️",
        75: "Neige forte ❄️",
        80: "Averses légères 🌦️",
        81: "Averses modérées 🌧️",
        82: "Averses fortes 🌧️",
        95: "Orage ⛈️"
    };

    return descriptions[code] || "Conditions météo inconnues";
}

// 2. Conseil pour les plantes
function getPlantAdvice(temp, rain) {
    if (rain > 0) {
        return "Pluie prévue : vérifiez l'humidité du sol avant l'arrosage.";
    }

    if (temp >= 30) {
        return "Température élevée : surveillez l'arrosage des plantes.";
    }

    if (temp <= 5) {
        return "Température basse : protégez les plantes sensibles au froid.";
    }

    return "Conditions favorables : continuez l'entretien habituel.";
}

// 3. Récupérer la météo
async function getMeteo(ville) {
    try {
        message.textContent = "Chargement de la météo...";
        btnMeteo.disabled = true;

        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(ville)}&count=1&language=fr&format=json`
        );

        if (!geoResponse.ok) {
            throw new Error("Erreur lors de la recherche de la ville.");
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            location.reload();
            throw new Error("Ville introuvable.");
            
        }

        const city = geoData.results[0];
        const { latitude, longitude, name, country } = city;

        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,precipitation,wind_speed_10m,weather_code&timezone=auto`
        );

        if (!weatherResponse.ok) {
            throw new Error("Impossible de récupérer la météo.");
           
        }

        const weatherData = await weatherResponse.json();
        const current = weatherData.current;

        nomVille.textContent = `${name}, ${country}`;
        temperature.textContent = `${current.temperature_2m} °C`;
        vent.textContent = `${current.wind_speed_10m} km/h`;
        precipitation.textContent = `${current.precipitation} mm`;

        message.textContent =
            `${getWeatherDescription(current.weather_code)} — ${getPlantAdvice(
                current.temperature_2m,
                current.precipitation
            )}`;

        message.className = "text-sm mt-3 text-center text-green-700";

    } catch (error) {
        message.textContent = error.message;
        message.className = "text-sm mt-3 text-center text-red-600";

    } finally {
        btnMeteo.disabled = false;
    }
}

// 4. Initialiser météo
export function initMeteo() {
    if (!inputVille || !btnMeteo) return;

    btnMeteo.addEventListener("click", () => {
        const ville = inputVille.value.trim();

        if (!ville) {
            message.textContent = "Veuillez saisir une ville.";
            location.reload();
            return;

        }

        getMeteo(ville);
    });

    inputVille.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            btnMeteo.click();
        }
    });
}

