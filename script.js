document.getElementById("registrationForm").addEventListener("submit", function (event) {
    event.preventDefault(); // Prevent default form submission

    const fullName = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const genderInputs = document.getElementsByName("gender");
    const errorMessage = document.getElementById("error-message");

    let selectedGender = "";
    for (let gender of genderInputs) {
        if (gender.checked) {
            selectedGender = gender.value;
            break;
        }
    }

    // Clear previous error
    errorMessage.style.display = "none";
    errorMessage.textContent = "";

    // Email regex pattern
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    // Validation checks
    if (fullName === "") {
        showError("Full Name is required.");
        return;
    }

    if (!emailPattern.test(email)) {
        showError("Please enter a valid email address.");
        return;
    }

    if (password.length < 6) {
        showError("Password must be at least 6 characters long.");
        return;
    }

    if (password !== confirmPassword) {
        showError("Passwords do not match.");
        return;
    }

    if (selectedGender === "") {
        showError("Please select a gender.");
        return;
    }

    // Success - form is valid
    alert(`Registration Successful!\n\nName: ${fullName}\nEmail: ${email}\nGender: ${selectedGender}`);

    // Optionally reset the form
    document.getElementById("registrationForm").reset();
});

// Helper function to show error
function showError(message) {
    const errorMessage = document.getElementById("error-message");
    errorMessage.style.display = "block";
    errorMessage.textContent = message;
}
