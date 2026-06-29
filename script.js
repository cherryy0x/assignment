// Welcome message when page loads
window.onload = function () {
    alert("Welcome to HTML Basic Tags Demonstration!");
    updateDateTime();
    setInterval(updateDateTime, 1000);
};

// Display current date and time
function updateDateTime() {
    const now = new Date();
    const dateTime = document.getElementById("datetime");

    if (dateTime) {
        dateTime.innerHTML = now.toLocaleString();
    }
}

// Character counter for Address textarea
const address = document.getElementById("address");
const counter = document.getElementById("count");

if (address && counter) {
    address.addEventListener("input", function () {
        counter.innerHTML = "Characters: " + address.value.length;
    });
}

// Form validation
const form = document.getElementById("myForm");

if (form) {
    form.addEventListener("submit", function (e) {

        const password = document.getElementById("password").value;

        // Password:
        // 2 uppercase
        // 8 lowercase
        // 2 numbers
        // 1 special character
        const pattern = /^(?=(?:.*[A-Z]){2})(?=(?:.*[a-z]){8})(?=(?:.*\d){2})(?=(?:.*[^A-Za-z0-9]){1}).+$/;

        if (!pattern.test(password)) {
            alert("Password must contain at least 2 uppercase letters, 8 lowercase letters, 2 numbers and 1 special character.");
            e.preventDefault();
            return;
        }

        const confirmSubmit = confirm("Do you want to submit the form?");

        if (!confirmSubmit) {
            e.preventDefault();
            return;
        }

        alert("Form submitted successfully!");
    });
}