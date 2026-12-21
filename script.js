
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const windSpeed = document.getElementById("windSpeed");
const errorMessage = document.getElementById("errorMessage");

const getWeather = async () => {
    const city = cityInput.value.trim();

    if (city === "") {
        errorMessage.textContent = "Please enter a city name!";
        return;
    }

    try {
        errorMessage.textContent = "Loading weather...";

        const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

        const geoResponse = await fetch(geoUrl);

        if (!geoResponse.ok) {
            throw new Error("Failed to find city");
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found!");
        }

        const cityData = geoData.results[0];

        const latitude = cityData.latitude;
        const longitude = cityData.longitude;

        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m`;

        const weatherResponse = await fetch(weatherUrl);

        if (!weatherResponse.ok) {
            throw new Error("Failed to fetch weather");
        }

        const weatherData = await weatherResponse.json();

        cityName.textContent = `${cityData.name}, ${cityData.country}`;
        temperature.textContent = `${weatherData.current.temperature_2m}°C`;
        windSpeed.textContent = `Wind Speed: ${weatherData.current.wind_speed_10m} km/h`;

        errorMessage.textContent = "";

    } catch (error) {
        errorMessage.textContent = error.message;
        temperature.textContent = "--°C";
        windSpeed.textContent = "Wind Speed: -- km/h";
        console.log(error);
    }
};

searchBtn.addEventListener("click", getWeather);
