import { navigate } from "../router.js";

export function sidebar(user) {
    const role = user?.role;

    const menus = {

        admin: `
            <li onclick="navigate('dashboard')">
                <i class="fa-solid fa-table-cells-large"></i>
                Tableau de bord
            </li>
            <li onclick="navigate('commandes')">
                <i class="fa-solid fa-cart-shopping"></i>
                Commandes
            </li>
            <li onclick="navigate('receptions')">
                <i class="fa-solid fa-box-open"></i>
                Réceptions
            </li>
            <li onclick="navigate('maCommande')">
                <i class="fa-solid fa-file-lines"></i>
                Ma commande
            </li>
            <li onclick="navigate('stations')">
                <i class="fa-solid fa-gas-pump"></i>
                Stations
            </li>
            <li onclick="navigate('stockLubrifiants')">
                <i class="fa-solid fa-oil-can"></i>
                Stock Lubrifiants
            </li>
            <li onclick="navigate('stockAccessoires')">
                <i class="fa-solid fa-screwdriver-wrench"></i>
                Stock Accessoires
            </li>
            <li onclick="navigate('utilisateurs')">
                <i class="fa-solid fa-users"></i>
                Utilisateurs
            </li>
            <li onclick="navigate('registerStaff')">
                <i class="fa-solid fa-user-plus"></i>
                Créer un compte
            </li>
        `,

        gerant_stock: `
            <li onclick="navigate('dashboard')">
                <i class="fa-solid fa-table-cells-large"></i>
                Tableau de bord
            </li>
            <li onclick="navigate('commandes')">
                <i class="fa-solid fa-cart-shopping"></i>
                Commandes
            </li>
            <li onclick="navigate('receptions')">
                <i class="fa-solid fa-box-open"></i>
                Réceptions
            </li>
            <li onclick="navigate('maCommande')">
                <i class="fa-solid fa-file-lines"></i>
                Ma commande
            </li>
            <li onclick="navigate('stations')">
                <i class="fa-solid fa-gas-pump"></i>
                Stations
            </li>
            <li onclick="navigate('stockLubrifiants')">
                <i class="fa-solid fa-oil-can"></i>
                Stock Lubrifiants
            </li>
            <li onclick="navigate('stockAccessoires')">
                <i class="fa-solid fa-screwdriver-wrench"></i>
                Stock Accessoires
            </li>
        `,

        gerant_station: `
            <li onclick="navigate('dashboard')">
                <i class="fa-solid fa-table-cells-large"></i>
                Tableau de bord
            </li>
            <li onclick="navigate('commandes')">
                <i class="fa-solid fa-cart-shopping"></i>
                Commandes
            </li>
            <li onclick="navigate('receptions')">
                <i class="fa-solid fa-box-open"></i>
                Réceptions
            </li>
            <li onclick="navigate('maCommande')">
                <i class="fa-solid fa-file-lines"></i>
                Ma commande
            </li>
            <li onclick="navigate('stockLubrifiants')">
                <i class="fa-solid fa-oil-can"></i>
                Stock Lubrifiants
            </li>
            <li onclick="navigate('stockAccessoires')">
                <i class="fa-solid fa-screwdriver-wrench"></i>
                Stock Accessoires
            </li>
            <li onclick="navigate('mouvementTransfert')">
                <i class="fa-solid fa-right-left"></i>
                MT (Mouvement de transfert)
            </li>
        `,

        chauffeur: `
            <li onclick="navigate('livraisons')">
                <i class="fa-solid fa-truck"></i>
                Livraisons à faire
            </li>
            <li onclick="navigate('livraisonsEffectuees')">
                <i class="fa-solid fa-circle-check"></i>
                Commandes livrées
            </li>
        `,

        client: `
            <li onclick="navigate('maCommande')">
                <i class="fa-solid fa-file-lines"></i>
                Ma commande
            </li>
            <li onclick="navigate('receptions')">
                <i class="fa-solid fa-box-open"></i>
                Réceptions
            </li>
            <li onclick="navigate('bonLivraison')">
                <i class="fa-solid fa-file-invoice"></i>
                BL (Bon de livraison)
            </li>
        `
    };

    return `
    <aside class="sidebar">

        <div>
            <div class="logo">
                <img src="images/logo.png">
                <h2>Gaydel Flux</h2>
            </div>

            <div class="user-info">
                <p><strong>${user.nom} ${user.prenom}</strong></p>
                <p>${role}</p>
            </div>

            <ul class="menu">
                ${menus[role] || ""}
            </ul>
        </div>

        <ul class="menu logout">
            <li onclick="logout()">
                <i class="fa-solid fa-right-from-bracket"></i>
                Déconnexion
            </li>
        </ul>

    </aside>
    `;
}

window.logout = function () {
    sessionStorage.removeItem("user");
    window.navigate("intro");
};