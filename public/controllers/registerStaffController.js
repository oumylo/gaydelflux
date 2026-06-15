import { navigate } from "../router.js";

export function initRegisterStaff() {
    const btn          = document.getElementById("registerStaffBtn");
    const roleSelect   = document.getElementById("role");
    const stationBlock = document.getElementById("stationBlock");
    const typeBlock    = document.getElementById("typeBlock");
    const plaqueBlock  = document.getElementById("plaqueBlock");

    // ── Afficher/masquer les champs selon le rôle ──
    if (roleSelect) {
        roleSelect.onchange = () => {
            const val       = roleSelect.value;
            const isStation = val === "gerant_station";
            const isChauffeur = val === "chauffeur";

            stationBlock.style.display  = isStation   ? "block" : "none";
            typeBlock.style.display     = isStation   ? "block" : "none";
            plaqueBlock.style.display   = isChauffeur ? "block" : "none";

            // Réinitialiser
            if (!isStation) {
                document.getElementById("station").value     = "";
                document.getElementById("typeStation").value = "";
            }
            if (!isChauffeur) {
                document.getElementById("plaque").value = "";
            }
        };
    }

    if (!btn) return;

    btn.onclick = async () => {
        const errorBox   = document.getElementById("staffError");
        const successBox = document.getElementById("staffSuccess");

        errorBox.classList.add("hidden");
        successBox.classList.add("hidden");

        const nom             = document.getElementById("nom").value.trim();
        const prenom          = document.getElementById("prenom").value.trim();
        const matricule       = document.getElementById("matricule").value.trim();
        const role            = document.getElementById("role").value;
        const password        = document.getElementById("password").value;
        const confirmpassword = document.getElementById("confirmpassword").value;

        // ── Validations de base ──
        if (!nom || !prenom || !matricule || !role || !password || !confirmpassword) {
            errorBox.textContent = "Tous les champs sont obligatoires";
            errorBox.classList.remove("hidden");
            return;
        }

        if (password !== confirmpassword) {
            errorBox.textContent = "Les mots de passe ne correspondent pas";
            errorBox.classList.remove("hidden");
            return;
        }

        const body = { nom, prenom, matricule, role, password };

        // ── Validation chauffeur ──
        if (role === "chauffeur") {
            const plaque = document.getElementById("plaque").value.trim();
            if (!plaque) {
                errorBox.textContent = "La plaque d'immatriculation est obligatoire";
                errorBox.classList.remove("hidden");
                return;
            }
            body.plaque = plaque;
        }

        // ── Validation gérant_station ──
        if (role === "gerant_station") {
            const station     = document.getElementById("station").value;
            const typeStation = document.getElementById("typeStation").value;

            if (!station) {
                errorBox.textContent = "Veuillez choisir une station";
                errorBox.classList.remove("hidden");
                return;
            }
            if (!typeStation) {
                errorBox.textContent = "Veuillez choisir un type de station";
                errorBox.classList.remove("hidden");
                return;
            }

            body.station     = station;
            body.typeStation = typeStation;
        }

        try {
            const res  = await fetch("/api/register/staff", {
                method:  "POST",
                headers: { "Content-Type": "application/json" },
                body:    JSON.stringify(body)
            });

            const data = await res.json();

            if (!data.success) {
                errorBox.textContent = data.message;
                errorBox.classList.remove("hidden");
                return;
            }

            successBox.textContent = `✅ Compte ${role} créé avec succès !`;
            successBox.classList.remove("hidden");

            // Vider le formulaire
            document.getElementById("nom").value             = "";
            document.getElementById("prenom").value          = "";
            document.getElementById("matricule").value       = "";
            document.getElementById("role").value            = "";
            document.getElementById("password").value        = "";
            document.getElementById("confirmpassword").value = "";
            document.getElementById("plaque").value          = "";
            stationBlock.style.display = "none";
            typeBlock.style.display    = "none";
            plaqueBlock.style.display  = "none";

        } catch (err) {
            errorBox.textContent = "Erreur serveur, réessayez.";
            errorBox.classList.remove("hidden");
        }
    };
}