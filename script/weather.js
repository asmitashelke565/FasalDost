
document.addEventListener("DOMContentLoaded", function() {

    // Sample Weather Data
    // Demonstration values only

    const weatherData = {

        temperature: 32,
        condition: "Sunny",
        humidity: 65,
        rainfall: 0,
        wind: 12

    };


    // Get HTML Elements

    const temperature =
        document.getElementById("temperature");

    const condition =
        document.getElementById("condition");

    const humidity =
        document.getElementById("humidity");

    const rainfall =
        document.getElementById("rainfall");

    const wind =
        document.getElementById("wind");

    const alertMessage =
        document.getElementById("alertMessage");


    // Display Weather Details

    temperature.textContent =
        weatherData.temperature + "°C";

    condition.textContent =
        weatherData.condition;

    humidity.textContent =
        weatherData.humidity + "%";

    rainfall.textContent =
        weatherData.rainfall + " mm";

    wind.textContent =
        weatherData.wind + " km/h";


    // Generate Weather Alerts

    if (weatherData.rainfall >= 50) {

        alertMessage.textContent =
            "Heavy Rainfall Alert!";

    }

    else if (weatherData.temperature >= 40) {

        alertMessage.textContent =
            "High Temperature Alert!";

    }

    else if (weatherData.wind >= 40) {

        alertMessage.textContent =
            "Strong Wind Alert!";

    }

    else if (weatherData.humidity >= 90) {

        alertMessage.textContent =
            "High Humidity Alert!";

    }

    else {

        alertMessage.textContent =
            "No alerts today!";

    }

});
