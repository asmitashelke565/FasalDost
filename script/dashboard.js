
// User Profile and Settings

// Edit Profile
document.getElementById("editProfile").addEventListener("click", function() {

    let newName = prompt("Enter your name:");

    if (newName && newName.trim() !== "") {
        document.getElementById("userName").innerText = newName.trim();
        alert("Profile updated successfully!");
    }

});

// Change Password
document.getElementById("changePassword").addEventListener("click", function() {

    let oldPassword = prompt("Enter your current password:");

    if (oldPassword) {

        let newPassword = prompt("Enter your new password:");

        if (newPassword && newPassword.length >= 6) {
            alert("Password change request completed in this demo!");
        } else if (newPassword !== null) {
            alert("Password must contain at least 6 characters.");
        }

    }

});

// Email Notifications
document.getElementById("emailToggle").addEventListener("change", function() {

    alert(this.checked ?
        "Email Notifications Enabled" :
        "Email Notifications Disabled");

});

// SMS Notifications
document.getElementById("smsToggle").addEventListener("change", function() {

    alert(this.checked ?
        "SMS Notifications Enabled" :
        "SMS Notifications Disabled");

});

// Marathi Language
document.getElementById("languageToggle").addEventListener("change", function() {

    if (this.checked) {
        alert("Marathi Language Selected!");
    } else {
        alert("English Language Selected!");
    }

});

// Notifications Functionality

const notifications = document.querySelectorAll(".notification-item");

notifications.forEach(function(notification) {

    notification.addEventListener("click", function() {

        notification.classList.remove("unread");

        alert(
            notification.querySelector("h3").innerText
        );

    });

});

function viewReport(crop, disease, date) {

    alert(
        "DISEASE DETECTION REPORT\n\n" +
        "Crop: " + crop + "\n" +
        "Disease: " + disease + "\n" +
        "Detection Date: " + date
    );

}
