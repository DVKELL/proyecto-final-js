import { getCurrentCookie } from "./ls-management.js";

// Si no existe una cookie, redirige al inicio de sesion
export const authVerification = () => {
  document.addEventListener("DOMContentLoaded", () => {
    if (!getCurrentCookie()) {
      window.location.href = "../external/login.html";
    }
  });
};
