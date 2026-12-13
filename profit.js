
function calculateProfit() {

    // Get input values

    let crop = document.getElementById("crop").value;

    let land = Number(document.getElementById("land").value);

    let cost = Number(document.getElementById("cost").value);

    let yieldAmount = Number(document.getElementById("yield").value);

    let price = Number(document.getElementById("price").value);

    // Validate inputs

    if (
        cost < 0 || yieldAmount < 0 || price < 0 ||
        !Number.isFinite(cost) ||
        !Number.isFinite(yieldAmount) ||
        !Number.isFinite(price)
    ) {
        alert("Please enter valid positive values.");
        return;
    }

    // Calculate total revenue

    let revenue = yieldAmount * price;

    // Calculate expected profit

    let profit = revenue - cost;

    // Display result

    document.getElementById("profit").innerText =
        "₹ " + profit.toLocaleString("en-IN");

    // Display message

    if (profit > 0) {

        document.getElementById("message").innerText =
            "Expected profit from " + crop +
            " cultivation on " + land + " acres.";

    }

    else if (profit === 0) {

        document.getElementById("message").innerText =
            "Your revenue and cultivation cost are equal.";

    }

    else {

        document.getElementById("message").innerText =
            "Estimated loss: Review your cultivation expenses.";

    }
}
