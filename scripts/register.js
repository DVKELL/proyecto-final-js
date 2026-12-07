// ToDo
/**
 * 1. Obtener los usuarios del local storage o inicializar con un arreglo vacio ✅
 * 2. Revisar si los datos existen antes de realizar un registro ✅
 * 2.1 Guardar al usuario en LS mediante el formulario de inicio de sesion ✅
 * 3. poner un event listener en cada input para detectar cambios ✅
 * 4. validar el contenido de cada input con regex ✅
 * 4.1 si no pasa la validacion, colocar un feedback en el help field ✅
 */

// Import de regex
import {
  passwordPattern,
  namePattern,
  emailPattern,
  regexValidation,
} from "./regex.js";

// Import de regex
import { register } from "./ls-management.js";

// Import de utilyties
import { showMessage, validateField } from "./utilyties.js";

// VARIABLES DOM
const firstName = document.getElementById("first-name");
const lastName = document.getElementById("last-name");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirm-password");
const role = document.getElementById("role");
const registerForm = document.getElementById("register-form");
const formFeedback = document.getElementById("form-feedback");
const messageElement = document.getElementById("message-element");
// const botonSubmit = document.querySelector('button[type="submit"]');

// const helpFields = document.querySelectorAll(".text-xs.text-slate-500");
const formInputs = document.querySelectorAll(
  ".rounded-lg.border.border-slate-300.bg-white.text-slate-900.placeholder-slate-400.text-sm.shadow-2xs",
);

//FUNCIONES

// Elimina un estilo y agrega uno a un elemento HTML
const classChanger = (element, lastClass, newClass) => {
  element.classList.remove(lastClass);
  element.classList.add(newClass);
};

// Valida el patron regex y cambia los estilos si pasa o no la validacion
const ChangeStyleFields = (element, pattern) => {
  if (!regexValidation(pattern, element.value)) {
    classChanger(element, "border-slate-300", "border-red-500");

    if (element.value === "") {
      classChanger(element, "border-red-500", "border-slate-300");
    }
  } else {
    classChanger(element, "border-red-500", "border-indigo-500");
  }
};

// valida cada input para asegurarse que todo cumpla con los patrones regex
const validateRegisterForm = () => {
  let isValid = true;

  if (
    !validateField(
      firstName,
      namePattern,
      "El nombre es obligatorio",
      "El nombre no es valido",
      formFeedback,
      messageElement,
    )
  ) {
    isValid = false;
    return;
  }

  if (
    !validateField(
      lastName,
      namePattern,
      "El apellido es obligatorio",
      "El apellido no es valido",
      formFeedback,
      messageElement,
    )
  ) {
    isValid = false;
    return;
  }

  if (
    !validateField(
      email,
      emailPattern,
      "El correo es obligatorio",
      "El correo no es valido",
      formFeedback,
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
      "La contraseña no es válida",
      formFeedback,
      messageElement,
    )
  ) {
    isValid = false;
    return;
  }

  if (confirmPassword.value !== password.value) {
    isValid = false;
    showMessage("las contrasenas no coinciden", formFeedback, messageElement);
    return;
  }

  return isValid;
};
//-------------------------------

// Ejecucion

// Le da un event listener a cada input para cambair los estilos dinamicamente
formInputs.forEach((f) => {
  f.addEventListener("input", () => {
    if (f.id === "first-name" || f.id === "last-name") {
      ChangeStyleFields(f, namePattern);
    }

    if (f.id === "email") {
      ChangeStyleFields(f, emailPattern);
    }

    if (f.id === "password") {
      ChangeStyleFields(f, passwordPattern);
    }

    if (f.id === "confirm-password") {
      if (f.value !== password.value) {
        classChanger(f, "border-slate-300", "border-red-500");
      } else {
        classChanger(f, "border-red-500", "border-indigo-500");
      }

      if (f.value === "") {
        classChanger(f, "border-red-500", "border-slate-300");
      }
    }
  });
});

registerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  let formCheck = validateRegisterForm();

  if (!formCheck) {
    return;
  }

  let userToRegister = {
    name: firstName.value.toLowerCase().trim(),
    lastName: lastName.value.toLowerCase().trim(),
    email: email.value.toLowerCase().trim(),
    password: password.value.trim(),
    role: role.value.trim(),
  };

  const result = register(userToRegister);

  if (!result.registered === true) {
    showMessage(result.message, formFeedback, messageElement);
  } else {
    registerForm.reset();
    window.location.href = "./login.html";
  }
});
