// IMPORT DE LS-MANAGEMENT
import {
  getUsers,
  setUsers,
  getCurrentCookie,
  logout,
  findUser,
} from "./ls-management.js";

// VARIABLES DOM
const welcomeSpan = document.getElementById("welcome-user-name");
const logoutBtn = document.getElementById("logout-btn");
const adminNavLink = document.getElementById("admin-nav-link");
const userFullName = document.getElementById("user-full-name");
const userEmail = document.getElementById("user-email");
const userRole = document.getElementById("user-current-role");
const navUserBadge = document.getElementById("nav-user-badge");
const toggleRoleBtn = document.getElementById("toggle-role-btn");

// Funciones

//Cambia el texto del boton toggle-rol-btn
const changeTextToggleBtn = (role) => {
  if (role === "admin") {
    toggleRoleBtn.textContent = "Cambiar rol a user";
  } else {
    toggleRoleBtn.textContent = "Cambiar rol a admin";
  }
};

// Funcion para cambiar el role del usuario
const toggleRole = (user, users) => {
  /* Funciona porque:
  Al hacer find y luego actualizar el role del objeto encontrado, 
  se modifica el array original de una vez
  */

  if (user.role === "admin") {
    user.role = "user";
  } else {
    user.role = "admin";
  }

  setUsers(users);

  // Sirve para recargar la paginay que se vean los cambios
  window.location.reload();
};

// EJECUCION

// Actualiza los datos del usuario al cargar la pagina
document.addEventListener("DOMContentLoaded", () => {
  let { userFound } = findUser(getCurrentCookie());

  // Vista de administracion solo para admins
  if (userFound.role === "admin") {
    adminNavLink.classList.remove("hidden");
  }

  changeTextToggleBtn(userFound.role);

  welcomeSpan.textContent = userFound.name;

  userFullName.textContent = `${userFound.name} ${userFound.lastName}`;
  userEmail.textContent = userFound.email;
  userRole.textContent = userFound.role;
  navUserBadge.textContent = `: ${userFound.role}`;
});

// Cierra sesion y redirige al login
logoutBtn.addEventListener("click", () => {
  logout();
});

// Al presionar el boton, cambiar el role del usuario
toggleRoleBtn.addEventListener("click", () => {
  let { userFound, users } = findUser(getCurrentCookie());

  toggleRole(userFound, users);
});
