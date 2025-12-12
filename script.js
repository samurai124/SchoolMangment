async function getWeather() {
    const city = document.getElementById("cityInput").value;
    const apiKey = "ca9020c50b3f2c4ad4f023bc81716311"; 

    if (city.trim() === "") return;

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=fr`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            alert("Ville introuvable !");
            return;
        }

        const data = await response.json();
        
        document.getElementById("cityName").textContent = data.name;
        document.getElementById("temperature").textContent = Math.round(data.main.temp) + "°C";
        document.getElementById("description").textContent = data.weather[0].description;
        document.getElementById("humidity").textContent = data.main.humidity + "%";

        // Icon météo
        const iconCode = data.weather[0].icon;

        const weatherIcon = document.getElementById("weatherIcon");
        weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

        weatherIcon.onerror = function () {
            weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}.png`;
        };

    } catch (error) {
        console.error(error);
        alert("Erreur de connexion");
    }
}

document.getElementById("rechercher").addEventListener("click", getWeather);

 