import { showMessage } from "./utilyties.js";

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
export const findUser = (user) => {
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
