const loginForm = document.querySelector("[data-login-form]");
const usernameInput = document.querySelector("#username");
const passwordInput = document.querySelector("#password");
const passwordToggle = document.querySelector("[data-password-toggle]");
const loginMessage = document.querySelector("#login-message");

function showLoginMessage(message, isError) {
    loginMessage.textContent = message;
    loginMessage.focus();

    if (isError) {
        loginMessage.classList.add("is-error");
        loginMessage.classList.remove("is-success");
    } else {
        loginMessage.classList.remove("is-error");
        loginMessage.classList.add("is-success");
    }
}

function togglePasswordVisibility() {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        passwordToggle.textContent = "Hide password";
    } else {
        passwordInput.type = "password";
        passwordToggle.textContent = "Show password";
    }
}

function validateLogin(event) {
    event.preventDefault();

    const username = usernameInput.value;
    const password = passwordInput.value;
    const atPosition = username.indexOf("@");
    const dotPosition = username.lastIndexOf(".");

    if (username === "") {
        showLoginMessage("Enter your username or email.", true);
        return;
    }

    if (atPosition !== -1 &&
        (atPosition === 0 ||
            atPosition !== username.lastIndexOf("@") ||
            dotPosition < atPosition + 2 ||
            dotPosition === username.length - 1)) {
        showLoginMessage("Enter email or username.", true);
        return;
    }

    if (password === "") {
        showLoginMessage("Enter your password.", true);
        return;
    }

    showLoginMessage("no data yet this is a placeholder.", false);
}

if (passwordInput && passwordToggle) {
    passwordToggle.addEventListener("click", togglePasswordVisibility);
}

if (loginForm && usernameInput && passwordInput && loginMessage) {
    loginForm.addEventListener("submit", validateLogin);
}