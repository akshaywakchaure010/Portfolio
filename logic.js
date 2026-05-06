

function validateForm() {
    
    // Get values
    let username = document.getElementById("username").value.trim();
    let email = document.getElementById("email").value.trim();


    // Error elements
    let userError = document.getElementById("userError");
    let emailError = document.getElementById("emailError");
    

    // Reset error messages
    userError.innerHTML = "";
    emailError.innerHTML = "";
    

    let isValid = true;

    // Username validation
    if (username === "") {
        userError.innerHTML = "Username is required.";
        isValid = false;
    }

    // Email validation
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (email === "") {
        emailError.innerHTML = "Email is required.";
        isValid = false;
    } else if (!email.match(emailPattern)) {
        emailError.innerHTML = "Enter a valid email.";
        isValid = false;
    }

    return isValid; // if false, form will not submit
}

