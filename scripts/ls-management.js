// Obtiene los usuarios que existen en LS o entrega un array vacio
const getUsers = () => {
  let users = JSON.parse(localStorage.getItem("users")) || [];
  return users;
};

// Escribe a los usuarios en el LS
const setUsers = (users) => {
  localStorage.setItem("users", JSON.stringify(users));
};

// Busca un usuario por su correo en el LS
const findUser = (user) => {
  let usuarios = getUsers();
  let userFound = usuarios.find((u) => u.email === user.email);

  return userFound;
};

// Guarda al usuario en el LS y redirige al login
export const register = (userToRegister) => {
  let usuarios = getUsers();
  let response = { message: "", registered: false };

  if (findUser(userToRegister)) {
    return (response = {
      message: "usuario ya registrado",
      registered: false,
    });
  } else {
    usuarios.push(userToRegister);
    setUsers(usuarios);
    return (response = {
      message: "usuario registrado correctamente",
      registered: true,
    });
  }
};

const setCookie = (user) => {
  document.cookie = `currentEmail=${user.email}; max-age=50; path=/`;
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

// Si existe una cookie, redirige al panel de usuario
export const cookieValidation = () => {
  document.addEventListener("DOMContentLoaded", () => {
    if (getCurrentCookie()) {
      window.location.href = "../internal/home.html";
    }
  });
};
