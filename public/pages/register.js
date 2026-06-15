export function registerPage() {
    return `
        <div class="login-container">

            <div class="login-card">

                <div class="login-header">
                    <img src="images/logo.png" alt="Logo" class="login-logo">
                    <h1>Gaydel Flux</h1>
                    <p>Création de compte client</p>
                </div>

                <h2>Inscription</h2>

                <div id="registerError" class="error-box hidden"></div>

                <form id="registerForm" class="login-form">

                    <div class="input-group">
                        <label>Nom</label>
                        <input type="text" id="nom" placeholder="Votre nom">
                    </div>

                    <div class="input-group">
                        <label>Prénom</label>
                        <input type="text" id="prenom" placeholder="Votre prénom">
                    </div>

                    <div class="input-group">
                        <label>Email</label>
                        <input type="email" id="email" placeholder="Email unique">
                    </div>

                    <div class="input-group">
                        <label>Mot de passe</label>
                        <input type="password" id="password" placeholder="Mot de passe">
                    </div>
                    <div class="input-group">
                        <label>Confirmer le Mot de passe</label>
                        <input type="password" id="confirmpassword" placeholder="Confirmer votre mot de passe">                    </div>

                    <button type="submit">S'inscrire</button>

                    <div class="login-footer">
                        <p>Déjà un compte ?</p>
                        <button type="button" onclick="navigate('login')">
                            Se connecter
                        </button>
                    </div>

                </form>
            </div>
        </div>
    `;
}