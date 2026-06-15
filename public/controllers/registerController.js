import { navigate } from "../router.js";

export function initRegister() {
    const form = document.getElementById("registerForm");
    if (!form) return;

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const nom             = document.getElementById("nom").value.trim();
        const prenom          = document.getElementById("prenom").value.trim();
        const email           = document.getElementById("email").value.trim();
        const password        = document.getElementById("password").value;
        const confirmpassword = document.getElementById("confirmpassword").value;
        const errorBox        = document.getElementById("registerError");

        if (!nom || !prenom || !email || !password || !confirmpassword) {
            errorBox.textContent = "Tous les champs sont obligatoires";
            errorBox.classList.remove("hidden");
            return;
        }

        if (!email.includes("@")) {
            errorBox.textContent = "Email invalide";
            errorBox.classList.remove("hidden");
            return;
        }

        if (password !== confirmpassword) {
            errorBox.textContent = "Les mots de passe ne correspondent pas";
            errorBox.classList.remove("hidden");
            return;
        }

        errorBox.classList.add("hidden");

        try {
            const res  = await fetch("/api/register/client", {
                method:  "POST",
                headers: { "Content-Type": "application/json" },
                body:    JSON.stringify({ nom, prenom, email, password })
            });

            const data = await res.json();

            if (!data.success) {
                errorBox.textContent = data.message;
                errorBox.classList.remove("hidden");
                return;
            }

            alert("✅ Compte créé ! Vous pouvez vous connecter.");
            navigate("login");

        } catch (err) {
            errorBox.textContent = "Erreur serveur, réessayez.";
            errorBox.classList.remove("hidden");
        }
    });
}
