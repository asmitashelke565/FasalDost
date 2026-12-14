
// Sample crop prices (₹ per quintal)
// These are demonstration values only.

const marketPrices = {

    "Wheat": {
        "Pune": 2150,
        "Nashik": 2120,
        "Solapur": 2000
    },

    "Onion": {
        "Pune": 3200,
        "Nashik": 3500,
        "Solapur": 2900
    },

    "Tomato": {
        "Pune": 2500,
        "Nashik": 2800,
        "Solapur": 2300
    },

    "Potato": {
        "Pune": 1800,
        "Nashik": 1900,
        "Solapur": 1700
    },

    "Rice": {
        "Pune": 3100,
        "Nashik": 3000,
        "Solapur": 2950
    },

    "Cotton": {
        "Pune": 7000,
        "Nashik": 6800,
        "Solapur": 7200
    },

    "Maize": {
        "Pune": 2200,
        "Nashik": 2300,
        "Solapur": 2100
    }

};


// Get HTML Elements

const cropSelect = document.getElementById("crop");

const locationSelect = document.getElementById("location");

const priceTable = document.getElementById("priceTable");

const message = document.getElementById("comparisonMessage");


// Initialize Bar Chart

const ctx = document.getElementById("priceChart");

const priceChart = new Chart(ctx, {

    type: "bar",

    data: {

        labels: ["Pune", "Nashik", "Solapur"],

        datasets: [{

            label: "Market Price (₹)",

            data: [2150, 2120, 2000],

            backgroundColor: [
                "#2879a8",
                "#2879a8",
                "#267d32"
            ],

            borderRadius: 6,

            barThickness: 35

        }]

    },

    options: {

        responsive: true,

        maintainAspectRatio: false,

        plugins: {

            legend: {
                display: false
            }

        },

        scales: {

            y: {

                beginAtZero: true,

                title: {
                    display: true,
                    text: "Price (₹)"
                }

            },

            x: {

                grid: {
                    display: false
                }

            }

        }

    }

});


// Compare Prices Button

document.getElementById("comparisonForm")
.addEventListener("submit", function(event) {

    event.preventDefault();


    const crop = cropSelect.value;

    const location = locationSelect.value;


    if (!crop || !location) {

        alert("Please select crop and location!");

        return;

    }


    // Get crop prices

    const prices = marketPrices[crop];


    // Market names

    const markets = Object.keys(prices);


    // Update Table

    priceTable.innerHTML = "";


    markets.forEach(function(market) {

        const row = document.createElement("tr");

        const marketCell = document.createElement("td");

        const priceCell = document.createElement("td");


        marketCell.textContent = market;

        priceCell.textContent =
            prices[market].toLocaleString("en-IN");


        row.appendChild(marketCell);

        row.appendChild(priceCell);

        priceTable.appendChild(row);

    });


    // Update Chart

    priceChart.data.labels = markets;

    priceChart.data.datasets[0].data =
        markets.map(market => prices[market]);

    priceChart.update();


    // Find Highest Price

    const highestMarket = markets.reduce(function(a, b) {

        return prices[a] > prices[b] ? a : b;

    });


    // Display Message

    message.textContent =
        crop + " has the highest sample price in " +
        highestMarket + " (₹" +
        prices[highestMarket].toLocaleString("en-IN") +
        " per quintal). Reference location: " + location + ".";

});
