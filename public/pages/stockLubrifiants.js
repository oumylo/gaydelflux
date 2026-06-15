import { sidebar } from "../components/sidebar.js";

export function stockLubrифiantPage() {
    const user = JSON.parse(sessionStorage.getItem("user"));
    return `
    <div class="container">
        ${sidebar(user)}
        <main class="content">
            <header>
                <h1>🛢️ Stock Lubrifiants</h1>
                <p>Gestion du stock de lubrifiants</p>
            </header>
            <div class="page-body">
                <p>Page en construction...</p>
            </div>
        </main>
    </div>
    `;
}