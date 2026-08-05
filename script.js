document.getElementById("registrationForm").addEventListener("submit", function (event) {

    event.preventDefault();

    // Personal Details
    const fname = document.getElementById("fname").value.trim();
    const lname = document.getElementById("lname").value.trim();
    const father = document.getElementById("father").value.trim();
    const mother = document.getElementById("mother").value.trim();
    const email = document.getElementById("email").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const dob = document.getElementById("dob").value;

    // File Uploads
    const photo = document.getElementById("photo").files.length;
    const sign = document.getElementById("sign").files.length;

    // Validation Patterns
    const namePattern = /^[A-Za-z ]+$/;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const mobilePattern = /^[6-9]\d{9}$/;

    // Function to validate names
    function validateName(value, fieldName) {
        if (value === "") {
            alert(fieldName + " is required.");
            return false;
        }

        if (!namePattern.test(value)) {
            alert(fieldName + " should contain only alphabets.");
            return false;
        }

        return true;
    }

    if (!validateName(fname, "First Name")) return;
    if (!validateName(lname, "Last Name")) return;
    if (!validateName(father, "Father Name")) return;
    if (!validateName(mother, "Mother Name")) return;

    // Email Validation
    if (email === "") {
        alert("Email is required.");
        return;
    }

    if (!emailPattern.test(email)) {
        alert("Enter a valid Email Address.");
        return;
    }

    // Mobile Validation
    if (mobile === "") {
        alert("Mobile Number is required.");
        return;
    }

    if (!mobilePattern.test(mobile)) {
        alert("Enter a valid 10-digit Mobile Number.");
        return;
    }

    // Date of Birth Validation
    if (dob === "") {
        alert("Please select Date of Birth.");
        return;
    }

    const today = new Date();
    const birthDate = new Date(dob);

    if (birthDate >= today) {
        alert("Date of Birth should be before today.");
        return;
    }

    // Percentage Validation
    const percentages = [
        { id: "per10", name: "10th" },
        { id: "per12", name: "12th" },
        { id: "perug", name: "Graduation" }
    ];

    for (let item of percentages) {
        const value = document.getElementById(item.id).value;

        if (value !== "" && (value < 0 || value > 100)) {
            alert(item.name + " Percentage should be between 0 and 100.");
            return;
        }
    }

    // Photo Validation
    if (photo === 0) {
        alert("Please upload your Photo.");
        return;
    }

    // Signature Validation
    if (sign === 0) {
        alert("Please upload your Signature.");
        return;
    }

    alert("Registration Submitted Successfully!");

    document.getElementById("registrationForm").reset();

});