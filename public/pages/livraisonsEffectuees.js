import { sidebar } from "../components/sidebar.js";

export function livraisonsEffectueesPage() {
    const user = JSON.parse(sessionStorage.getItem("user"));
    return `
    <div class="container">
        ${sidebar(user)}
        <main class="content">
            <header>
                <h1>Commandes livrées</h1>
                <p>Historique des livraisons effectuées</p>
            </header>
            <div class="page-body">
                <p>Page en construction...</p>
            </div>
        </main>
    </div>
    `;
}