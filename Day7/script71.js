let email = document.querySelector("#email");
let password = document.querySelector("#password");
let form = document.querySelector("form");

form.addEventListener("submit", function (e) {
    e.preventDefault();
    document.querySelector("#error").textContent = "";
    document.querySelector("#password-error").textContent = "";
    document.querySelector("#resultMessage").textContent = "";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex =
/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

const isEmailValid = emailRegex.test(email.value);
const isPasswordValid = passwordRegex.test(password.value);

let isValid = true;

if (!isEmailValid) {
    document.querySelector("#error").textContent = "Invalid email. Please check your email.";
    isValid = false;
}
if (!isPasswordValid) {
    document.querySelector("#password-error").textContent = "Invalid password. Please check your password.";
    isValid = false;
}

if (isValid) {
    document.querySelector("#resultMessage").textContent = "Form submitted successfully!";

}

});