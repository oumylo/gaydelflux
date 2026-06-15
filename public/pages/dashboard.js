import { sidebar } from "../components/sidebar.js";

export function dashboardPage() {
    const user     = JSON.parse(sessionStorage.getItem("user"));
    const fullName = user ? `${user.nom} ${user.prenom}` : "Utilisateur";
    const role     = user ? user.role : "";

    return `
    <div class="container">

        ${sidebar(user)}

        <main class="content">

            <header>
                <h1>Bonjour 👋</h1>
                <p>Connecté en tant que :
                   <strong>${fullName}</strong> (${role})
                </p>
            </header>

            <div class="cards">

                <div class="card">
                    <i class="fa-solid fa-cart-shopping"></i>
                    <h3>Commandes en cours</h3>
                    <span>—</span>
                </div>

                <div class="card">
                    <i class="fa-solid fa-boxes-stacked"></i>
                    <h3>Total produits</h3>
                    <span>—</span>
                </div>

                <div class="card danger">
                    <i class="fa-solid fa-triangle-exclamation"></i>
                    <h3>Alertes rupture</h3>
                    <span>3</span>
                </div>

            </div>

            <!-- Produits cliquables avec animation -->
            <div class="produits">

                <div class="produit" onclick="navigate('stockLubrifiants')">
                    <img src="images/baril.png">
                    <div class="titre">Stock Lubrifiant</div>
                </div>

                <div class="produit" onclick="navigate('stockAccessoires')">
                    <img src="images/accessoir.png">
                    <div class="titre">Stock Accessoires</div>
                </div>

            </div>

        </main>
    </div>
    `;
}