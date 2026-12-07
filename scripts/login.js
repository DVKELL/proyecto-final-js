// Import de ls-management
import { login, getCurrentCookie, cookieValidation } from "./ls-management.js";

// Import de utilityes
import { showMessage, validateField } from "./utilyties.js";

// Import de regex
import { passwordPattern, emailPattern } from "./regex.js";

// VARIABLES DOM
const email = document.getElementById("email");
const password = document.getElementById("password");
const loginForm = document.getElementById("login-form");
const feedbackContainer = document.getElementById("login-feedback");
const messageElement = document.getElementById("message-element");

const rememberCheckBox = document.getElementById("remember-me");

// FUNCIONES input, pattern, emptyMessage, invalidMessage
const validateLoginForm = () => {
  let isValid = true;

  if (
    !validateField(
      email,
      emailPattern,
      "El correo es obligatorio",
      "El correo ingresado es invalido",
      feedbackContainer,
      messageElement,
    )
  ) {
    isValid = false;
    return;
  }

  if (
    !validateField(
      password,
      passwordPattern,
      "La contraseña es obligatoria",
      "La contraseña ingresada es invalida",
      feedbackContainer,
      messageElement,
    )
  ) {
    isValid = false;
    return;
  }

  return isValid;
};

const changeColor = () => {
  feedbackContainer.classList.remove(
    "border-rose-200",
    "bg-rose-50",
    "text-rose-700",
  );

  feedbackContainer.classList.add(
    "border-indigo-200",
    "bg-indigo-50",
    "text-indigo-700",
  );

  setTimeout(() => {
    feedbackContainer.classList.remove(
      "border-indigo-200",
      "bg-indigo-50",
      "text-indigo-700",
    );

    feedbackContainer.classList.add(
      "border-rose-200",
      "bg-rose-50",
      "text-rose-700",
    );
  }, 2400);
};

// EJECUCION
cookieValidation();

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  // Si las validaciones fallan, se sale de la funcion
  if (!validateLoginForm()) {
    return;
  }

  let usuario = {
    email: email.value.trim(),
    password: password.value.trim(),
  };

  let message = login(usuario);

  if (message === "Inicio de sesión exitoso") {
    changeColor();
  }

  showMessage(message, feedbackContainer, messageElement);

  setTimeout(() => {
    if (getCurrentCookie() === usuario.email) {
      // Si esta checked elimina la tiempo de expiracion de la cookie
      if (rememberCheckBox.checked) {
        console.log("checked");
        document.cookie = `currentEmail=${usuario.email}; path=/`;
      }

      window.location.href = "../internal/home.html";
    }
  }, 2300);
});
