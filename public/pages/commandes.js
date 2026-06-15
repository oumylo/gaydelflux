import { sidebar } from "../components/sidebar.js";

export function commandesPage() {
    const user = JSON.parse(sessionStorage.getItem("user"));
    return `
    <div class="container">
        ${sidebar(user)}
        <main class="content">
            <header>
                <h1>Commandes</h1>
                <p>Gestion des commandes</p>
            </header>
            <div class="page-body">
                <p>Page en construction...</p>
            </div>
        </main>
    </div>
    `;
}