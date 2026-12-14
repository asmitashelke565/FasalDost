
function sendMessage() {

    let input = document.getElementById("userInput");
    let chatBox = document.getElementById("chatBox");

    let question = input.value.trim();

    if (question === "") {
        alert("Please enter your question!");
        return;
    }

    // Display user message
    let userMessage = document.createElement("div");

    userMessage.className = "message user-message";
    userMessage.innerText = question;

    chatBox.appendChild(userMessage);

    // Generate AI response
    let answer = getResponse(question.toLowerCase());

    // Display bot response
    let botMessage = document.createElement("div");

    botMessage.className = "message bot-message";
    botMessage.innerText = answer;

    chatBox.appendChild(botMessage);

    // Clear input
    input.value = "";

    // Scroll to latest message
    chatBox.scrollTop = chatBox.scrollHeight;
}


// Farming Question Responses

function getResponse(question) {

    if (question.includes("tomato")) {
        return "For tomato, NPK 19:19:19 or organic manure may be suitable. Select fertilizer based on soil testing and crop stage.";
    }

    else if (question.includes("rice")) {
        return "Rice generally requires nitrogen, phosphorus and potassium. Urea and DAP may be used according to soil test recommendations.";
    }

    else if (question.includes("wheat")) {
        return "Wheat requires balanced nutrients. Use suitable NPK fertilizers according to soil conditions.";
    }

    else if (question.includes("disease")) {
        return "Upload a clear picture of your affected plant leaf in the Plant Disease Detection section to check possible diseases.";
    }

    else if (question.includes("water") || question.includes("irrigation")) {
        return "Water your crops according to soil moisture, crop type and weather conditions. Avoid overwatering.";
    }

    else if (question.includes("weather")) {
        return "Check the Weather Dashboard for temperature, rainfall, humidity and weather alerts.";
    }

    else if (question.includes("fertilizer")) {
        return "Fertilizer selection depends on crop type, soil nutrients, pH and crop growth stage.";
    }

    else if (question.includes("price")) {
        return "Visit the Crop Price Prediction section to estimate crop prices and compare mandi prices.";
    }

    else {
        return "Thank you for your question! Please ask about crops, fertilizers, plant diseases, irrigation or farming practices.";
    }
}


// Send message using Enter key

document.getElementById("userInput").addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        sendMessage();
    }

});
