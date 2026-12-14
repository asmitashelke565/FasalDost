
function recommendCrop() {

    // Get user inputs

    let soil = document.getElementById("soil").value;

    let npk = document.getElementById("npk").value;

    let ph = parseFloat(
        document.getElementById("ph").value
    );

    let temp = parseInt(
        document.getElementById("temp").value
    );

    let cropList = document.getElementById("cropList");

    let message = document.getElementById("resultMessage");


    // Crop recommendation demonstration rules

    let crops = [];

    if (soil === "Black Soil") {

        crops = ["Cotton", "Soybean", "Gram"];

    }

    else if (soil === "Red Soil") {

        crops = ["Groundnut", "Millet", "Pulses"];

    }

    else if (soil === "Alluvial Soil") {

        crops = ["Wheat", "Rice", "Sugarcane"];

    }

    else if (soil === "Laterite Soil") {

        crops = ["Cashew", "Tea", "Coffee"];

    }

    else if (soil === "Sandy Soil") {

        crops = ["Watermelon", "Groundnut", "Millet"];

    }

    else {

        crops = ["Rice", "Wheat", "Vegetables"];

    }


    // Display recommended crops

    cropList.innerHTML = "";

    crops.forEach(function(crop) {

        let card = document.createElement("div");

        card.className = "crop-card";

        let image = document.createElement("div");

        image.className = "crop-placeholder";

        image.textContent = getCropEmoji(crop);

        let heading = document.createElement("h3");

        heading.textContent = crop;

        card.appendChild(image);

        card.appendChild(heading);

        cropList.appendChild(card);

    });


    // Display message

    message.textContent =
        "Recommendations based on " + soil +
        ", pH " + ph + " and temperature " +
        temp + "°C.";

}


// Crop emojis for dynamically generated cards

function getCropEmoji(crop) {

    const emojis = {

        "Cotton": "🌱",
        "Soybean": "🌿",
        "Gram": "🫘",
        "Groundnut": "🥜",
        "Millet": "🌾",
        "Pulses": "🌱",
        "Wheat": "🌾",
        "Rice": "🌾",
        "Sugarcane": "🎋",
        "Cashew": "🌳",
        "Tea": "🍃",
        "Coffee": "☕",
        "Watermelon": "🍉",
        "Vegetables": "🥬"

    };

    return emojis[crop] || "🌱";

}
