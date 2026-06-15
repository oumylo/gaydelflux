export function loginPage() {
    return `
        <div class="login-container">
            <div class="login-card">

                <div class="login-header">
                    <img src="images/logo.png" class="login-logo">
                    <h1>Gaydel Flux</h1>
                    <p>Connexion</p>
                </div>

                <h2>Connexion</h2>

                <div id="loginError" class="error-box hidden"></div>

                <form id="loginForm" class="login-form">

                    <div class="input-group">
                        <label>Email ou Matricule</label>
                        <input type="text" id="loginIdentifier" placeholder="Email ou Matricule">
                    </div>

                    <div class="input-group">
                        <label>Mot de passe</label>
                        <input type="password" id="loginPassword">
                    </div>

                    <button type="submit">Se connecter</button>

                    <div class="login-footer">
                        <button type="button" onclick="navigate('register')">
                            Créer un compte client
                        </button>
                    </div>

                </form>
            </div>
        </div>
    `;
}