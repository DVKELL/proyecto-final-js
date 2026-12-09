import { getCurrentCookie, findUser } from "./ls-management.js";

// Si no existe una cookie, redirige al inicio de sesion
export const authVerification = (visibleFor) => {
  document.addEventListener("DOMContentLoaded", () => {
    switch (true) {
      case visibleFor === "user":
        if (!getCurrentCookie()) {
          window.location.href = "../external/login.html";
        }
        break;

      case visibleFor === "admin":
        let { userFound } = findUser(getCurrentCookie());

        if (!getCurrentCookie()) {
          window.location.href = "../external/login.html";
        }

        if (userFound.role !== "admin") {
          window.location.href = "../internal/home.html";
        }
        break;
    }
  });
};
