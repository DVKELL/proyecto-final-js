// ---------- MENSAJES
// Muestra un mensaje en el container
export const showMessage = (message, containerMessage, element) => {
  containerMessage.classList.remove("hidden");
  element.textContent = message;
  setTimeout(() => {
    containerMessage.classList.add("hidden");
    element.textContent = "";
  }, 3000);
};

// ---------- VALIDACIONES
// Valida y muestra mensajes si el input esta vacio o si no cumple con el patron regex
export const validateField = (
  input,
  pattern,
  emptyMessage,
  invalidMessage,
  messageContainer,
  messageElement,
) => {
  const inputValue = input.value.trim();

  if (inputValue === "") {
    showMessage(emptyMessage, messageContainer, messageElement);
    return false;
  }

  if (!pattern.test(inputValue)) {
    showMessage(invalidMessage, messageContainer, messageElement);
    return false;
  }

  return true;
};
