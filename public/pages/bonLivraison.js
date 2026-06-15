import { sidebar } from "../components/sidebar.js";

export function bonLivraisonPage() {
    const user = JSON.parse(sessionStorage.getItem("user"));
    return `
    <div class="container">
        ${sidebar(user)}
        <main class="content">
            <header>
                <h1>📄 Bons de Livraison</h1>
                <p>Suivi des bons de livraison</p>
            </header>
            <div class="page-body">
                <p>Page en construction...</p>
            </div>
        </main>
    </div>
    `;
}