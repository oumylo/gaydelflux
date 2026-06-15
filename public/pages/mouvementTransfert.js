import { sidebar } from "../components/sidebar.js";

export function mouvementTransfertPage() {
    const user = JSON.parse(sessionStorage.getItem("user"));
    return `
    <div class="container">
        ${sidebar(user)}
        <main class="content">
            <header>
                <h1>🔄 Mouvements de Transfert</h1>
                <p>Suivi des mouvements de transfert (MT)</p>
            </header>
            <div class="page-body">
                <p>Page en construction...</p>
            </div>
        </main>
    </div>
    `;
}