// document.addEventListener("DOMContentLoaded");

// Lista de cosas
/**
 * 1. Obtener los usuarios del local storage o inicializar con un arreglo vacio ✅
 * 2. Revisar si los datos existen antes de realizar un registro ✅
 * 2.1 Guardar al usuario en LS mediante el formulario de inicio de sesion ✅
 * 3. poner un event listener en cada input para detectar cambios
 * 4. validar el contenido de cada input con regex
 * 4.1 si no pasa la validacion, colocar un feedback en el help field
 */

// VARIABLES DOM
const firstName = document.getElementById("first-name");
const lastName = document.getElementById("last-name");
const email = document.getElementById("email");
const password = document.getElementById("password");
const role = document.getElementById("role");
const registerForm = document.getElementById("register-form");
const formFeedback = document.getElementById("form-feedback");
const messageContainer = document.getElementById("message-container");
const botonSubmit = document.querySelector('button[type="submit"]');

const helpFields = document.querySelectorAll(".text-xs.text-slate-500");
const formInputs = document.querySelectorAll(
  ".rounded-lg.border.border-slate-300.bg-white.text-slate-900.placeholder-slate-400.text-sm.shadow-2xs",
);

/*
  helpFields.forEach((field) => {
  if (field.id === "first-name-help") {
    console.log(field);
  }
});
*/

//VARIABLES REGEX
const passwordPattern = /^(?=.*[A-Z])(?=.*[^a-zA-Z0-9\s]).{8,20}$/;
const namePattern = /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ]{2,}$/;
const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

//FUNCIONES

// Permite elegir un patron y un string para realizar la validacion
const regexValidation = (pattern, str) => {
  return pattern.test(str);
};

// Muestra un mensaje en el container
export const showMessage = (message) => {
  formFeedback.classList.remove("hidden");
  messageContainer.textContent = message;
  setTimeout(() => {
    formFeedback.classList.add("hidden");
    messageContainer.textContent = "";
  }, 3000);
};

// Obtiene los usuarios que existen en LS o entrega un array vacio
export const getUsers = () => {
  let users = JSON.parse(localStorage.getItem("users")) || [];
  return users;
};

export const setUsers = (users) => {
  localStorage.setItem("users", JSON.stringify(users));
};

export const findUser = (user) => {
  let userFound = usuarios.find((u) => u.email === user.email);

  return userFound;
};

export const register = () => {
  let userToRegister = {
    name: firstName.value.toLowerCase().trim(),
    lastName: lastName.value.toLowerCase().trim(),
    email: email.value.toLowerCase().trim(),
    password: password.value.toLowerCase().trim(),
    role: role.value.trim(),
  };

  if (findUser(userToRegister)) {
    showMessage("usuario ya registrado");
    return;
  } else {
    usuarios.push(userToRegister);
    setUsers(usuarios);
  }
};

// Elimina un estilo y agrega uno a un elemento HTML
const classChanger = (element, lastClass, newClass) => {
  element.classList.remove(lastClass);
  element.classList.add(newClass);
};

const validateCorrectFields = (element, pattern) => {
  if (!regexValidation(pattern, element.value)) {
    classChanger(element, "border-slate-300", "border-red-500");
    if (element.value === "") {
      classChanger(element, "border-red-500", "border-slate-300");
    }
  } else {
    classChanger(element, "border-red-500", "border-indigo-500");
  }
};

// Ejecucion
let usuarios = getUsers();

formInputs.forEach((f) => {
  f.addEventListener("input", () => {
    if (f.id === "first-name" || f.id === "last-name") {
      validateCorrectFields(f, namePattern);
    }

    if (f.id === "email") {
      validateCorrectFields(f, emailPattern);
    }

    if (f.id === "password") {
      validateCorrectFields(f, passwordPattern);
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
  // register();
  if (botonSubmit) {
    console.log(botonSubmit);
  }
});
