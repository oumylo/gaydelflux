import { introPage }                from "./pages/intro.js";
import { loginPage }                from "./pages/login.js";
import { registerPage }             from "./pages/register.js";
import { registerStaffPage }        from "./pages/registerStaff.js";
import { dashboardPage }            from "./pages/dashboard.js";
import { commandesPage }            from "./pages/commandes.js";
import { receptionsPage }           from "./pages/receptions.js";
import { maCommandePage }           from "./pages/maCommande.js";
import { stationsPage }             from "./pages/stations.js";
import { stockLubrифiantPage }      from "./pages/stockLubrifiants.js";
import { stockAccessoiresPage }     from "./pages/stockAccessoires.js";
import { utilisateursPage,
         initUtilisateurs }         from "./pages/utilisateurs.js";
import { livraisonsPage }           from "./pages/livraisons.js";
import { livraisonsEffectueesPage } from "./pages/livraisonsEffectuees.js";
import { bonLivraisonPage }         from "./pages/bonLivraison.js";
import { mouvementTransfertPage }   from "./pages/mouvementTransfert.js";

import { initLogin }         from "./controllers/loginController.js";
import { initRegister }      from "./controllers/registerController.js";
import { initRegisterStaff } from "./controllers/registerStaffController.js";

export function navigate(page) {
    const app = document.getElementById("app");

    // ── Protection registerStaff : admin uniquement ──
    if (page === "registerStaff") {
        const user = JSON.parse(sessionStorage.getItem("user"));
        if (!user || user.role !== "admin") {
            alert("Accès refusé");
            navigate("dashboard");
            return;
        }
    }

    // ── Protection : connexion requise ──
    const pagesProtegees = [
        "dashboard", "commandes", "receptions", "maCommande",
        "stations", "stockLubrifiants", "stockAccessoires",
        "utilisateurs", "livraisons", "livraisonsEffectuees",
        "bonLivraison", "mouvementTransfert", "registerStaff"
    ];

    if (pagesProtegees.includes(page)) {
        const user = JSON.parse(sessionStorage.getItem("user"));
        if (!user) {
            navigate("login");
            return;
        }
    }

    if (page === "intro")                app.innerHTML = introPage();
    if (page === "login")                app.innerHTML = loginPage();
    if (page === "register")             app.innerHTML = registerPage();
    if (page === "registerStaff")        app.innerHTML = registerStaffPage();
    if (page === "dashboard")            app.innerHTML = dashboardPage();
    if (page === "commandes")            app.innerHTML = commandesPage();
    if (page === "receptions")           app.innerHTML = receptionsPage();
    if (page === "maCommande")           app.innerHTML = maCommandePage();
    if (page === "stations")             app.innerHTML = stationsPage();
    if (page === "stockLubrifiants")     app.innerHTML = stockLubrифiantPage();
    if (page === "stockAccessoires")     app.innerHTML = stockAccessoiresPage();
    if (page === "utilisateurs")         app.innerHTML = utilisateursPage();
    if (page === "livraisons")           app.innerHTML = livraisonsPage();
    if (page === "livraisonsEffectuees") app.innerHTML = livraisonsEffectueesPage();
    if (page === "bonLivraison")         app.innerHTML = bonLivraisonPage();
    if (page === "mouvementTransfert")   app.innerHTML = mouvementTransfertPage();

    setTimeout(() => {
        initLogin();
        initRegister();
        initRegisterStaff();
        initUtilisateurs();
    }, 0);
}

window.navigate = navigate;
