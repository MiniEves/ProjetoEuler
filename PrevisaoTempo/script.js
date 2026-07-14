var citySelect = document.getElementById("city-select");
var button = document.getElementById("get-weather-btn");
var weatherCard = document.getElementById("weather-card");

button.addEventListener("click", function () {

    if (citySelect.value === "") {
        return;
    }

    showWeather(citySelect.value);

});

async function getWeather(city) {

    try {

        var response = await fetch(
            "https://weather-proxy.freecodecamp.rocks/api/city/" + city
        );

        if (!response.ok) {
            throw new Error("Erro ao buscar dados.");
        }

        return await response.json();

    } catch (error) {

        console.error(error);

    }

}

async function showWeather(city) {

    var weather = await getWeather(city);

    if (!weather) {

        alert("Something went wrong, please try again later...");

        return;

    }

    weatherCard.classList.remove("hidden");

    document.getElementById("location").textContent =
        weather.name ?? "N/A";

    document.getElementById("weather-main").textContent =
        weather.weather?.[0]?.main ?? "N/A";

    document.getElementById("main-temperature").textContent =
        weather.main?.temp !== undefined
            ? weather.main.temp + " °C"
            : "N/A";

    document.getElementById("feels-like").textContent =
        weather.main?.feels_like !== undefined
            ? weather.main.feels_like + " °C"
            : "N/A";

    document.getElementById("humidity").textContent =
        weather.main?.humidity !== undefined
            ? weather.main.humidity + " %"
            : "N/A";

    document.getElementById("wind").textContent =
        weather.wind?.speed !== undefined
            ? weather.wind.speed + " m/s"
            : "N/A";

    document.getElementById("wind-gust").textContent =
        weather.wind?.gust !== undefined
            ? weather.wind.gust + " m/s"
            : "N/A";

    document.getElementById("weather-icon").src =
        weather.weather?.[0]?.icon ?? "";

    document.getElementById("weather-icon").alt =
        weather.weather?.[0]?.description ?? "Ícone do clima";

}