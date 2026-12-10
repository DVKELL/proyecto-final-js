// IMPORTS
import {
  getUsers,
  findUser,
  register,
  setUsers,
  logout,
} from "./ls-management.js";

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
const logoutBtn = document.getElementById("logout-btn");

// VARIABLES DEL MODAL
const modal = document.getElementById("edit-user-modal");
const CloseModalBtn = document.getElementById("close-edit-modal-btn");
const modalFirstName = document.getElementById("modal-edit-first-name");
const modalLastName = document.getElementById("modal-edit-last-name");
const modalEmail = document.getElementById("modal-edit-email");
const modalPassword = document.getElementById("modal-edit-password");
const modalRole = document.getElementById("modal-edit-role");
const modalEditForm = document.getElementById("modal-edit-user-form");

const modalFeedback = document.getElementById("modal-feedback");
const modalFeedbackMeesage = document.getElementById("modal-feedback-message");

//VARIABLES GLOBALES
let emailUserToUpdate = "";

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

// Valida el formulario del modal antes de actualizar al usuario
const validateModalForm = () => {
  let isValid = true;

  if (
    !validateField(
      modalFirstName,
      namePattern,
      "El nombre es obligatorio",
      "El nombre no es valido",
      modalFeedback,
      modalFeedbackMeesage,
    )
  ) {
    isValid = false;
    return;
  }

  if (
    !validateField(
      modalLastName,
      namePattern,
      "El apellido es obligatorio",
      "El apellido no es valido",
      modalFeedback,
      modalFeedbackMeesage,
    )
  ) {
    isValid = false;
    return;
  }

  if (
    !validateField(
      modalEmail,
      emailPattern,
      "El correo es obligatorio",
      "El correo no es valido",
      modalFeedback,
      modalFeedbackMeesage,
    )
  ) {
    isValid = false;
    return;
  }

  if (modalPassword.value === "") {
    isValid = true;
  } else {
    if (
      !validateField(
        modalPassword,
        passwordPattern,
        "la contraseña es obligatoria",
        "la contraseña no es valida",
        modalFeedback,
        modalFeedbackMeesage,
      )
    ) {
      isValid = false;
      return;
    }
  }

  return isValid;
};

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

const deleteUser = (email) => {
  let cleanEmail = email.split("-")[1];
  let { userFound, users } = findUser(cleanEmail);
  let newUsers = users.filter((u) => u.email !== userFound.email);
  setUsers(newUsers);
  window.location.reload();
};

const loadModal = (email) => {
  modal.classList.remove("hidden");

  let cleanEmail = email.split("-")[1];

  let { userFound } = findUser(cleanEmail);
  modalFirstName.value = userFound.name;
  modalLastName.value = userFound.lastName;
  modalEmail.value = userFound.email;
  modalRole.value = userFound.role;

  emailUserToUpdate = cleanEmail;
  return emailUserToUpdate;
};

const updateUser = (email, userToUpdate) => {
  let { userFound, users } = findUser(email);

  userFound.name = userToUpdate.name;
  userFound.lastName = userToUpdate.lastName;
  userFound.email = userToUpdate.email;

  if (userToUpdate.password !== "") {
    userFound.password = userToUpdate.password;
  }
  userFound.role = userToUpdate.role;

  setUsers(users);

  modal.classList.add("hidden");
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
          id=update-${u.email}
          type="button"
          class="edit-user-btn px-3 py-1.5 rounded-lg text-xs font-medium text-indigo-600 bg-indigo-50 hover:bg-indigo-100 transition-colors cursor-pointer"
          >
          Editar
        </button>
        <button
          id=delete-${u.email}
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

usersTableBody.addEventListener("click", (e) => {
  if (e.target.id.includes("delete")) {
    deleteUser(e.target.id);
  }

  if (e.target.id.includes("update")) {
    loadModal(e.target.id);
  }
});

modalEditForm.addEventListener("submit", (e) => {
  e.preventDefault();

  let validation = validateModalForm();

  if (!validation) return;

  let userToUpdate = {
    name: modalFirstName.value,
    lastName: modalLastName.value,
    email: modalEmail.value,
    password: modalPassword.value,
    role: modalRole.value,
  };

  updateUser(emailUserToUpdate, userToUpdate);

  window.location.reload();
});

logoutBtn.addEventListener("click", () => logout());
