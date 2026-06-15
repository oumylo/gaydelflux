export function registerStaffPage() {
    return `
        <div class="login-container">
            <div class="login-card">

                <div class="login-header">
                    <img src="images/logo.png" class="login-logo">
                    <h1>Gaydel Flux</h1>
                    <p>Créer un compte staff</p>
                </div>

                <div id="staffError" class="error-box hidden"></div>
                <div id="staffSuccess" class="success-box hidden"></div>

                <div class="login-form">

                    <div class="input-group">
                        <label>Nom</label>
                        <input type="text" id="nom" placeholder="Nom">
                    </div>

                    <div class="input-group">
                        <label>Prénom</label>
                        <input type="text" id="prenom" placeholder="Prénom">
                    </div>

                    <div class="input-group">
                        <label>Matricule</label>
                        <input type="text" id="matricule" placeholder="Matricule">
                    </div>

                    <div class="input-group">
                        <label>Rôle</label>
                        <select id="role">
                            <option value="">-- Choisir un rôle --</option>
                            <option value="chauffeur">Chauffeur</option>
                            <option value="gerant_station">Gérant de Station</option>
                            <option value="gerant_stock">Gérant de Stock</option>
                        </select>
                    </div>

                    <!-- PLAQUE (visible si chauffeur) -->
                    <div id="plaqueBlock" class="input-group" style="display:none;">
                        <label>Plaque d'immatriculation</label>
                        <input type="text" id="plaque"
                               placeholder="Ex: DK 1234 AB">
                    </div>

                    <!-- STATION (visible si gérant_station) -->
                    <div id="stationBlock" class="input-group" style="display:none;">
                        <label>Station</label>
                        <select id="station">
                            <option value="">-- Choisir une station --</option>
                            <option value="yeumbeul">Yeumbeul</option>
                            <option value="ben_baraque">Ben Baraque</option>
                            <option value="thies">Thiès</option>
                            <option value="moubour">Moubour</option>
                            <option value="ziguinchor">Ziguinchor</option>
                        </select>
                    </div>

                    <!-- TYPE DE STATION (visible si gérant_station) -->
                    <div id="typeBlock" class="input-group" style="display:none;">
                        <label>Type de station</label>
                        <select id="typeStation">
                            <option value="">-- Choisir un type --</option>
                            <option value="carburant">Carburant</option>
                            <option value="lubrifiants">Lubrifiants</option>
                            <option value="mixte">Mixte</option>
                        </select>
                    </div>

                    <div class="input-group">
                        <label>Mot de passe</label>
                        <input type="password" id="password"
                               placeholder="Mot de passe">
                    </div>

                    <div class="input-group">
                        <label>Confirmer le mot de passe</label>
                        <input type="password" id="confirmpassword"
                               placeholder="Confirmer le mot de passe">
                    </div>

                    <button type="button" id="registerStaffBtn">
                        Créer le compte
                    </button>

                    <div class="login-footer">
                        <button type="button" onclick="navigate('dashboard')">
                            Retour Dashboard
                        </button>
                    </div>

                </div>
            </div>
        </div>
    `;
}