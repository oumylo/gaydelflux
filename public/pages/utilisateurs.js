import { sidebar } from "../components/sidebar.js";

export function utilisateursPage() {
    const user = JSON.parse(sessionStorage.getItem("user"));
    return `
    <div class="container">
        ${sidebar(user)}
        <main class="content">
            <header>
                <h1>👥 Utilisateurs</h1>
                <p>Liste de tous les comptes enregistrés</p>
            </header>
            <div id="usersTableContainer">
                <p>Chargement...</p>
            </div>
        </main>
    </div>
    `;
}

export async function initUtilisateurs() {
    const container = document.getElementById("usersTableContainer");
    if (!container) return;

    try {
        const res  = await fetch("/api/users");
        const data = await res.json();

        if (!data.success || data.users.length === 0) {
            container.innerHTML = "<p>Aucun utilisateur trouvé.</p>";
            return;
        }

        container.innerHTML = `
        <table class="users-table">
            <thead>
                <tr>
                    <th>Nom</th>
                    <th>Prénom</th>
                    <th>Rôle</th>
                    <th>Matricule / Email</th>
                    <th>Station</th>
                    <th>Plaque</th>
                </tr>
            </thead>
            <tbody>
                ${data.users.map(u => `
                <tr>
                    <td>${u.nom || "—"}</td>
                    <td>${u.prenom || "—"}</td>
                    <td><span class="badge-role badge-${u.role}">${u.role}</span></td>
                    <td>${u.matricule || u.email || "—"}</td>
                    <td>${u.station || "—"}</td>
                    <td>${u.plaque || "—"}</td>
                </tr>
                `).join("")}
            </tbody>
        </table>
        `;
    } catch (err) {
        container.innerHTML = "<p>Erreur de chargement.</p>";
    }
}
