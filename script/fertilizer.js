
function getFertilizer() {

    // Get selected values

    let crop = document.getElementById("crop").value;

    let npk = document.getElementById("npk").value;


    // Fertilizer recommendation data

    let recommendations = {

        Rice: {
            fertilizer: "Urea + DAP",
            application: "2-3 bags/acre"
        },

        Wheat: {
            fertilizer: "Urea + DAP + Potash",
            application: "2-3 bags/acre"
        },

        Cotton: {
            fertilizer: "Urea + SSP",
            application: "2 bags/acre"
        },

        Soybean: {
            fertilizer: "DAP + Potash",
            application: "1-2 bags/acre"
        },

        Sugarcane: {
            fertilizer: "Urea + DAP + MOP",
            application: "3-4 bags/acre"
        },

        Maize: {
            fertilizer: "Urea + DAP",
            application: "2-3 bags/acre"
        },

        Gram: {
            fertilizer: "DAP + Rhizobium",
            application: "1-2 bags/acre"
        }

    };


    // Get recommendation

    let result = recommendations[crop];


    // Display result

    document.getElementById("fertilizerName")
        .textContent = result.fertilizer;

    document.getElementById("application")
        .textContent = "Application: " + result.application;

}
