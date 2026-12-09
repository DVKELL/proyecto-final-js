// IMPORTS
import { getUsers, findUser, register } from "./ls-management.js";

import { authVerification } from "./auth.js";

import { validateField } from "./utils.js";

import { namePattern, passwordPattern, emailPattern } from "./regex.js";

// VARIABLES DOM
const usersTableBody = document.getElementById("users-table-body");
const adminFeedback = document.getElementById("admin-feedback");
const message = document.getElementById("admin-feedback-message");
const emptyUsersContainer = document.getElementById("empty-users-state");
const standardUsersCount = document.getElementById("standard-users-count");
const adminUsersCount = document.getElementById("admin-users-count");
const totalUsersCount = document.getElementById("total-users-count");
const adminForm = document.getElementById("admin-user-form");
const adminFirstName = document.getElementById("admin-first-name");
const adminLastName = document.getElementById("admin-last-name");
const adminEmail = document.getElementById("admin-email");
const adminPassword = document.getElementById("admin-password");
const adminRole = document.getElementById("admin-role");

// VARIABLES DEL MODAL
const modal = document.getElementById("edit-user-modal");
const CloseModalBtn = document.getElementById("close-edit-modal-btn");

// FUNCIONES
const usersCount = () => {
  let usersTotal = getUsers();
  let admins = 0;
  let users = 0;

  usersTotal.forEach((u) => {
    if (u.role === "admin") admins++;
    if (u.role === "user") users++;
  });

  standardUsersCount.textContent = users;
  adminUsersCount.textContent = admins;
  totalUsersCount.textContent = usersTotal.length;

  return usersTotal;
};

// Valida el formulario antes de registrar al usuario
const validateAdminForm = () => {
  let isValid = true;

  if (
    !validateField(
      adminFirstName,
      namePattern,
      "El nombre es obligatorio",
      "El nombre no es valido",
      adminFeedback,
      message,
    )
  ) {
    isValid = false;
    return;
  }

  if (
    !validateField(
      adminLastName,
      namePattern,
      "El apellido es obligatorio",
      "El apellido no es valido",
      adminFeedback,
      message,
    )
  ) {
    isValid = false;
    return;
  }

  if (
    !validateField(
      adminEmail,
      emailPattern,
      "El correo es obligatorio",
      "El correo no es valido",
      adminFeedback,
      message,
    )
  ) {
    isValid = false;
    return;
  }

  if (
    !validateField(
      adminPassword,
      passwordPattern,
      "la contraseña es obligatoria",
      "la contraseña no es valida",
      adminFeedback,
      message,
    )
  ) {
    isValid = false;
    return;
  }

  return isValid;
};

// Ejecucion
authVerification("admin");

document.addEventListener("DOMContentLoaded", () => {
  let users = usersCount();
  usersTableBody.innerHTML = "";

  users.forEach((u) => {
    const tr = document.createElement("tr");
    tr.className = "hover:bg-slate-50/80 transition-colors";
    tr.innerHTML = `
    <td class="py-4 px-5">
      <div class="font-medium text-slate-900">${u.name} ${u.lastName}</div>
    </td>
    <td class="py-4 px-5 text-slate-600">
      ${u.email}
    </td>
    <td class="py-4 px-5">
      <span
        class="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-semibold bg-indigo-100 text-indigo-700"
      >
        ${u.role}
      </span>
    </td>
    <td class="py-4 px-5 text-right whitespace-nowrap">
      <div class="inline-flex items-center gap-2">
        <button
          type="button"
          class="edit-user-btn px-3 py-1.5 rounded-lg text-xs font-medium text-indigo-600 bg-indigo-50 hover:bg-indigo-100 transition-colors cursor-pointer"
        >
          Editar
        </button>
        <button
          type="button"
          class="delete-user-btn px-3 py-1.5 rounded-lg text-xs font-medium text-rose-600 bg-rose-50 hover:bg-rose-100 transition-colors cursor-pointer"
        >
          Eliminar
        </button>
      </div>
    </td>
    `;

    usersTableBody.appendChild(tr);
  });
});

adminForm.addEventListener("submit", (e) => {
  e.preventDefault();

  let userToRegister = {
    name: adminFirstName.value.trim(),
    lastName: adminLastName.value.trim(),
    email: adminEmail.value.toLowerCase().trim(),
    password: adminPassword.value.trim(),
    role: adminRole.value.trim(),
  };

  let validation = validateAdminForm();

  if (!validation) {
    return;
  }

  register(userToRegister);
  window.location.reload();
});

// Modal de actualizacion
CloseModalBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
});
