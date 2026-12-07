//VARIABLES REGEX
export const passwordPattern = /^(?=.*[A-Z])(?=.*[^a-zA-Z0-9\s]).{8,20}$/;
export const namePattern =
  /^(?=.{2,}$)[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ]+(?: [a-zA-ZáéíóúÁÉÍÓÚñÑüÜ]+)*$/;

export const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

//FUNCIONES

// Permite elegir un patron y un string para realizar la validacion
export const regexValidation = (pattern, str) => {
  return pattern.test(str);
};
