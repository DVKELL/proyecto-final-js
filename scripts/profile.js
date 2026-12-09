import { authVerification } from "./auth.js";

import {
  findUser,
  getCurrentCookie,
  setUsers,
  logout,
} from "./ls-management.js";

import { validateField, showMessage } from "./utils.js";

import { namePattern, passwordPattern, emailPattern } from "./regex.js";

// VARIABLES DOM
const adminNavLink = document.getElementById("admin-nav-link");
const navUserBadge = document.getElementById("nav-user-badge");
const profileForm = document.getElementById("profile-form");
const profileFirstName = document.getElementById("profile-first-name");
const profileLastName = document.getElementById("profile-last-name");
const profileEmail = document.getElementById("profile-email");
const profilePassword = document.getElementById("profile-password");
const profileConfirmPassword = document.getElementById(
  "profile-confirm-password",
);
const profileFeedback = document.getElementById("profile-feedback");
const profileMessageP = document.getElementById("profile-message-element");
const logoutBtn = document.getElementById("logout-btn");

// FUNCIONES
const validateProfileForm = () => {
  let isValid = true;

  if (
    !validateField(
      profileFirstName,
      namePattern,
      "El nombre es obligatorio",
      "El nombre no es valido",
      profileFeedback,
      profileMessageP,
    )
  ) {
    isValid = false;
    return;
  }

  if (
    !validateField(
      profileLastName,
      namePattern,
      "El apellido es obligatorio",
      "El apellido no es valido",
      profileFeedback,
      profileMessageP,
    )
  ) {
    isValid = false;
    return;
  }

  if (
    !validateField(
      profileEmail,
      emailPattern,
      "El correo es obligatorio",
      "El correo no es valido",
      profileFeedback,
      profileMessageP,
    )
  ) {
    isValid = false;
    return;
  }

  // Si la contraseña esta vacia se ignora, si tiene algo, se valida
  if (profilePassword.value === "") {
    isValid = true;
  } else {
    if (
      !validateField(
        profilePassword,
        passwordPattern,
        "la contraseña es obligatoria",
        "la contraseña no es valida",
        profileFeedback,
        profileMessageP,
      )
    ) {
      isValid = false;
      return;
    }
  }

  if (profileConfirmPassword.value !== profilePassword.value) {
    isValid = false;
    showMessage(
      "las contraseñas no coinciden",
      profileFeedback,
      profileMessageP,
    );
    return;
  }

  return isValid;
};

// const dataUpdate = (firstName, lastName, email, password) => {
//   let { userFound, users } = findUser(getCurrentCookie());

//   userFound.name = firstName;
//   userFound.lastName = lastName;
//   userFound.email = email.toLowerCase();
//   userFound.password = password;

//   console.log(users);

//   setUsers(users);
// };

// Evita el ingreso de usuarios no logedos

authVerification();

let { userFound, users } = findUser(getCurrentCookie());

// Escribe los datos del usuario en el formulario
document.addEventListener("DOMContentLoaded", () => {
  // Vista de administracion solo para admins
  if (userFound.role === "admin") {
    adminNavLink.classList.remove("hidden");
  }

  profileFirstName.value = userFound.name;
  profileLastName.value = userFound.lastName;
  profileEmail.value = userFound.email;
  navUserBadge.textContent = `: ${userFound.role}`;
});

// Actualizacion de datos
profileForm.addEventListener("submit", (e) => {
  e.preventDefault();

  let validation = validateProfileForm();

  if (!validation) {
    return;
  }

  userFound.name = profileFirstName.value.trim();
  userFound.lastName = profileLastName.value.trim();
  userFound.email = profileEmail.value.toLowerCase().trim();

  if (profilePassword.value) {
    userFound.password = profilePassword.value.trim();
  }

  showMessage(
    "Los datos se han actualizado correctamente",
    profileFeedback,
    profileMessageP,
  );

  setUsers(users);

  setTimeout(() => {
    window.location.reload();
  }, 1200);
});

// Cierra sesion y redirige al login
logoutBtn.addEventListener("click", () => {
  logout();
});
