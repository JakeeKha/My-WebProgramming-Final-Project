const loginForm = document.querySelector("[data-login-form]");
const usernameInput = document.querySelector("#username");
const passwordInput = document.querySelector("#password");
const passwordToggle = document.querySelector("[data-password-toggle]");
const loginMessage = document.querySelector("#login-message");
const clearSessionButton = document.querySelector("#clear-session");

function showConditionsError() {
    showLoginMessage("Conditions not met", true);
}

function showLoginMessage(message, isError) {
    loginMessage.textContent = message;
    loginMessage.classList.toggle("is-error", isError);
    loginMessage.classList.toggle("is-success", !isError && message !== "");
}

function usernameIsValid() {
    const username = usernameInput.value;
    const atPosition = username.indexOf("@");

    if (username === "" || username.indexOf(" ") !== -1 || username.indexOf("\t") !== -1) {
        return false;
    }

    if (atPosition !== -1) {
        const dotPosition = username.lastIndexOf(".");
        return atPosition > 0 &&
            atPosition === username.lastIndexOf("@") &&
            dotPosition >= atPosition + 2 &&
            dotPosition < username.length - 1;
    }

    return true;
}

function passwordIsValid() {
    const password = passwordInput.value;
    let hasUppercase = false;
    let hasLowercase = false;
    let hasNumber = false;

    for (let i = 0; i < password.length; i++) {
        if (password[i] >= "A" && password[i] <= "Z") {
            hasUppercase = true;
        }
        if (password[i] >= "a" && password[i] <= "z") {
            hasLowercase = true;
        }
        if (password[i] >= "0" && password[i] <= "9") {
            hasNumber = true;
        }
    }

    return password.length >= 8 && hasUppercase && hasLowercase && hasNumber;
}

function updateValidation() {
    if (usernameIsValid() && passwordIsValid()) {
        showLoginMessage("", false);
    } else {
        showConditionsError();
    }
}

function togglePasswordVisibility() {
    const showPassword = passwordInput.type === "password";
    passwordInput.type = showPassword ? "text" : "password";
    passwordToggle.textContent = showPassword ? "Hide password" : "Show password";
}

async function validateLogin() {
    if (!usernameIsValid() || !passwordIsValid()) {
        showConditionsError();
        if (!usernameIsValid()) {
            usernameInput.focus();
        } else {
            passwordInput.focus();
        }
        return;
    }

    const response = await fetch("../data/validlogins.json").catch(function () {
        showConditionsError();
        return null;
    });

    if (!response) {
        return;
    }
    if (!response.ok) {
        showConditionsError();
        return;
    }

    const validLogins = await response.json().catch(function () {
        return null;
    });

    if (!Array.isArray(validLogins)) {
        showConditionsError();
        return;
    }

    let matchedUsername = "";
    const enteredUsername = usernameInput.value.toLowerCase();

    for (let i = 0; i < validLogins.length; i++) {
        const account = validLogins[i];

        if (!account || typeof account.username !== "string" ||
            typeof account.email !== "string" || typeof account.password !== "string") {
            showConditionsError();
            return;
        }

        if ((account.username.toLowerCase() === enteredUsername ||
            account.email.toLowerCase() === enteredUsername) &&
            account.password === passwordInput.value) {
            matchedUsername = account.username;
            break;
        }
    }

    if (matchedUsername === "") {
        showConditionsError();
        return;
    }

    if (typeof Storage === "undefined") {
        showConditionsError();
        return;
    }

    localStorage.setItem("jinksUsername", usernameInput.value);
    showLoginMessage("Login successful. Welcome back, " + matchedUsername + "!", false);
}

function handleLoginSubmission() {
    validateLogin();
    return false;
}

function restoreSavedUsername() {
    if (typeof Storage === "undefined") {
        showConditionsError();
        return;
    }

    const savedUsername = localStorage.getItem("jinksUsername");

    if (savedUsername) {
        usernameInput.value = savedUsername;
        showLoginMessage("Saved username loaded. Enter your password to sign in.", false);
    }
}

function clearSavedUsername() {
    if (typeof Storage === "undefined") {
        showConditionsError();
        return;
    }

    localStorage.removeItem("jinksUsername");
    usernameInput.value = "";
    showLoginMessage("Saved username cleared.", false);
}

if (passwordInput && passwordToggle) {
    passwordToggle.addEventListener("click", togglePasswordVisibility);
}

if (loginForm && usernameInput && passwordInput && loginMessage) {
    usernameInput.addEventListener("input", updateValidation);
    usernameInput.addEventListener("blur", updateValidation);
    passwordInput.addEventListener("input", updateValidation);
    passwordInput.addEventListener("blur", updateValidation);
    loginForm.onsubmit = handleLoginSubmission;
    restoreSavedUsername();
}

if (clearSessionButton && usernameInput && loginMessage) {
    clearSessionButton.addEventListener("click", clearSavedUsername);
}
