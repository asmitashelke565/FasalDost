
function updateFarm() {

    let land = prompt("Enter your land area:");

    if (land === null || land.trim() === "") {
        return;
    }

    let soil = prompt("Enter your soil type:");

    if (soil === null || soil.trim() === "") {
        return;
    }

    let crops = prompt("Enter your crops:");

    if (crops === null || crops.trim() === "") {
        return;
    }

    document.getElementById("land").innerText = land;
    document.getElementById("soil").innerText = soil;
    document.getElementById("crops").innerText = crops;

    alert("Farm details updated successfully!");
}
