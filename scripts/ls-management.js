// Obtiene los usuarios que existen en LS o entrega un array vacio
export const getUsers = () => {
  let users = JSON.parse(localStorage.getItem("users")) || [];
  return users;
};

// Escribe a los usuarios en el LS
export const setUsers = (users) => {
  localStorage.setItem("users", JSON.stringify(users));
};

// Busca un usuario por su correo en el LS
export const findUser = (email) => {
  /* Funciona porque:
  Al hacer find y luego exportar tanto el objeto encontrado como todo el array
  las modificaciones se guardaran en el array original
  */

  let users = getUsers();
  let userFound = users.find((u) => u.email === email);

  return { userFound, users };
};

// Guarda al usuario en el LS y redirige al login
export const register = (userToRegister) => {
  // let usuarios = getUsers();
  let response = { message: "", registered: false };

  let { userFound, users } = findUser(userToRegister.email);

  if (userFound) {
    return (response = {
      message: "usuario ya registrado",
      registered: false,
    });
  } else {
    users.push(userToRegister);
    setUsers(users);
    return (response = {
      message: "usuario registrado correctamente",
      registered: true,
    });
  }
};

export const setCookie = (user) => {
  document.cookie = `currentEmail=${user.email}; max-age=7200; path=/`;
};

export const getCurrentCookie = () => {
  const currentCookie = document.cookie
    .split("; ")
    .find((row) => row.startsWith("currentEmail="))
    ?.split("=")[1];

  return currentCookie;
};

export const login = (user) => {
  let users = getUsers();
  let userFound = users.find(
    (u) => u.email === user.email && u.password === user.password,
  );

  if (userFound !== undefined) {
    setCookie(userFound);
    return "Inicio de sesión exitoso";
  } else {
    return "Usuario o Contraseña invalido";
  }
};

export const logout = () => {
  document.cookie = `currentEmail=; path=/;`;
  window.location.href = "../external/login.html";
};

// Si existe una cookie, redirige al panel de usuario
export const cookieValidation = () => {
  document.addEventListener("DOMContentLoaded", () => {
    if (getCurrentCookie()) {
      window.location.href = "../internal/home.html";
    }
  });
};
