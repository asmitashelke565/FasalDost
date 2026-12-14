
const stateData = {

    "Maharashtra": {
        "Pune": ["Pune Market", "Manjri Market"],
        "Nashik": ["Nashik Market", "Lasalgaon Market"],
        "Satara": ["Satara Market", "Karad Market"],
        "Kolhapur": ["Kolhapur Market"]
    },

    "Gujarat": {
        "Ahmedabad": ["Ahmedabad Market"],
        "Rajkot": ["Rajkot Market"]
    },

    "Karnataka": {
        "Bengaluru": ["Bengaluru Market"],
        "Mysuru": ["Mysuru Market"]
    },

    "Madhya Pradesh": {
        "Indore": ["Indore Market"],
        "Bhopal": ["Bhopal Market"]
    }

};


// Crop price demo data (₹ per quintal)

const cropPrices = {
    "Onion": 3200,
    "Tomato": 2500,
    "Potato": 1800,
    "Wheat": 2400,
    "Rice": 3100,
    "Cotton": 7000,
    "Maize": 2200
};


// Select Elements

const stateSelect = document.getElementById("state");

const districtSelect = document.getElementById("district");

const marketSelect = document.getElementById("market");

const cropSelect = document.getElementById("crop");


// District Selection

stateSelect.addEventListener("change", function() {

    const state = this.value;

    districtSelect.innerHTML =
        '<option value="">Select District</option>';

    marketSelect.innerHTML =
        '<option value="">Select Market</option>';

    if (stateData[state]) {

        Object.keys(stateData[state]).forEach(function(district) {

            const option = document.createElement("option");

            option.value = district;

            option.textContent = district;

            districtSelect.appendChild(option);

        });

    }

});


// Market Selection

districtSelect.addEventListener("change", function() {

    const state = stateSelect.value;

    const district = this.value;

    marketSelect.innerHTML =
        '<option value="">Select Market</option>';

    if (stateData[state] && stateData[state][district]) {

        stateData[state][district].forEach(function(market) {

            const option = document.createElement("option");

            option.value = market;

            option.textContent = market;

            marketSelect.appendChild(option);

        });

    }

});


// Create Chart

const ctx = document.getElementById("priceChart");

const priceChart = new Chart(ctx, {

    type: "line",

    data: {

        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],

        datasets: [{

            label: "Crop Price",

            data: [1800, 2200, 2100, 2600, 2400, 3200],

            borderColor: "#2879a8",

            backgroundColor: "rgba(40,121,168,0.12)",

            borderWidth: 3,

            tension: 0.3,

            fill: true,

            pointRadius: 4,

            pointBackgroundColor: "#2879a8"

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

                beginAtZero: false,

                title: {
                    display: true,
                    text: "Price (₹)"
                }

            },

            x: {

                title: {
                    display: true,
                    text: "Months"
                }

            }

        }

    }

});


// Predict Price Button

document.getElementById("priceForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const crop = cropSelect.value;

    const state = stateSelect.value;

    const district = districtSelect.value;

    const market = marketSelect.value;


    if (!crop || !state || !district || !market) {

        alert("Please fill all the details!");

        return;

    }


    // Get Demo Price

    const price = cropPrices[crop];


    // Display Estimated Price

    document.getElementById("estimatedPrice").textContent =
        "₹ " + price + " / Qt";


    // Generate Demo Trend

    const trend = [

        Math.round(price * 0.65),

        Math.round(price * 0.78),

        Math.round(price * 0.75),

        Math.round(price * 0.90),

        Math.round(price * 0.85),

        price

    ];


    // Update Chart

    priceChart.data.datasets[0].data = trend;

    priceChart.update();


    // Display Message

    document.getElementById("resultMessage").textContent =
        crop + " price estimate for " + market +
        ", " + district + ", " + state +
        ". Demo data only.";

});
