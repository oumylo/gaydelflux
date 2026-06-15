import { navigate } from "../router.js";

export function initLogin() {
    setTimeout(() => {
        const form = document.getElementById("loginForm");
        if (!form) return;

        form.onsubmit = async (e) => {
            e.preventDefault();

            const input    = document.getElementById("loginIdentifier").value.trim();
            const password = document.getElementById("loginPassword").value;
            const errorBox = document.getElementById("loginError");

            if (!input || !password) {
                errorBox.textContent = "Champs obligatoires";
                errorBox.classList.remove("hidden");
                return;
            }

            errorBox.classList.add("hidden");

            try {
                const res = await fetch("/api/login", {
                    method:  "POST",
                    headers: { "Content-Type": "application/json" },
                    body:    JSON.stringify({ login: input, password })
                });

                const data = await res.json();

                if (!data.success) {
                    errorBox.textContent = data.message;
                    errorBox.classList.remove("hidden");
                    return;
                }

                sessionStorage.setItem("user", JSON.stringify(data.user));
                navigate("dashboard");

            } catch (err) {
                errorBox.textContent = "Erreur serveur";
                errorBox.classList.remove("hidden");
            }
        };
    }, 0);
}
