export function introPage() {
    return `

    <!-- ── NAVBAR ── -->
    <nav class="navbar">
        <div class="navbar-inner">
            <a href="#" class="navbar-logo">
                <i class="fa-solid fa-droplet"></i>
                <span>Gaydel Flux</span>
            </a>
            <div class="navbar-links">
                <a href="#solutions">Solutions</a>
                <a href="#fonctionnement">Fonctionnement</a>
                <a href="#roles">Rôles</a>
            </div>
            <button class="btn-connect"
                onclick="import('./router.js').then(r => r.navigate('login'))">
                Se Connecter
            </button>
        </div>
    </nav>

    <!-- ── HERO ── -->
    <section class="hero">
        <img
            src="https://dxm.content-center.totalenergies.com/api/wedia/dam/transform/xysh7dg731ta7iok56dj5qgxth/quelle-huile-flotte-e1-jpg.webp"
            alt="Lubrifiants">
        <div class="hero-overlay"></div>
        <div class="hero-content">
            <h1>Optimisez votre gestion de fluides</h1>
        </div>
    </section>

    <!-- ── SOLUTIONS ── -->
    <section id="solutions" class="solutions">
        <h2 class="section-title">Nos Solutions</h2>
        <div class="section-bar"></div>

        <div class="cards-grid">

            <div class="card">
                <div class="card-header">
                    <div class="card-icon icon-green">
                        <i class="fa-solid fa-boxes-stacked"></i>
                    </div>
                    <h3>Gestion des Stocks</h3>
                </div>
                <p>Suivi en temps réel des niveaux par produit et par format.
                   Alertes automatiques au passage du seuil.</p>
            </div>

            <div class="card">
                <div class="card-header">
                    <div class="card-icon icon-blue">
                        <i class="fa-solid fa-cart-shopping"></i>
                    </div>
                    <h3>Commandes</h3>
                </div>
                <p>Réception et suivi des commandes fournisseurs.
                   Consolidation des besoins de toutes les stations.</p>
            </div>

            <div class="card">
                <div class="card-header">
                    <div class="card-icon icon-gray">
                        <i class="fa-solid fa-box-open"></i>
                    </div>
                    <h3>Réceptions</h3>
                </div>
                <p>Enregistrement des arrivées produits en entrepôt.
                   Vérification quantité et signalement des écarts.</p>
            </div>

            <div class="card">
                <div class="card-header">
                    <div class="card-icon icon-green">
                        <i class="fa-solid fa-truck"></i>
                    </div>
                    <h3>Livraisons</h3>
                </div>
                <p>Génération de bons de livraison et mouvements de transfert
                   vers les stations du réseau.</p>
            </div>

            <div class="card">
                <div class="card-header">
                    <div class="card-icon icon-orange">
                        <i class="fa-solid fa-triangle-exclamation"></i>
                    </div>
                    <h3>Alertes</h3>
                </div>
                <p>Notification immédiate quand un produit passe sous
                   le seuil minimum défini.</p>
            </div>

            <div class="card">
                <div class="card-header">
                    <div class="card-icon icon-gray">
                        <i class="fa-solid fa-table-cells-large"></i>
                    </div>
                    <h3>Tableau de bord</h3>
                </div>
                <p>Vue synthétique des indicateurs clés : commandes en cours,
                   total stock, activités récentes.</p>
            </div>

        </div>
    </section>

    <!-- ── FONCTIONNEMENT ── -->
    <section id="fonctionnement" class="fonctionnement">
        <div class="fonct-inner">
            <div class="fonct-header">
                <span class="badge badge-orange">Comment ça fonctionne</span>
                <h2>4 processus couverts de bout en bout</h2>
                <p>De la commande à la vente en station, tout est tracé</p>
            </div>

            <div class="steps">
                <div class="steps-line"></div>

                <div class="step">
                    <div class="step-circle active"><span>1</span></div>
                    <h4>Expression des besoins</h4>
                    <p>Consolidation multi-stations</p>
                </div>

                <div class="step">
                    <div class="step-circle inactive"><span>2</span></div>
                    <h4>Réception entrepôt</h4>
                    <p>Vérification & écarts</p>
                </div>

                <div class="step">
                    <div class="step-circle inactive"><span>3</span></div>
                    <h4>Émission BL & MT</h4>
                    <p>Bons de livraison</p>
                </div>

                <div class="step">
                    <div class="step-circle inactive"><span>4</span></div>
                    <h4>Vente en station</h4>
                    <p>Suivi des sorties</p>
                </div>
            </div>
        </div>
    </section>

    <!-- ── RÔLES ── -->
    <section id="roles" class="roles">
        <div class="roles-header">
            <span class="badge badge-orange-light">Utilisateurs</span>
            <h2>Qui utilise Gaydel Flux ?</h2>
            <p>5 profils, une plateforme unifiée</p>
        </div>

        <div class="roles-grid">

            <div class="role-card">
                <div class="role-icon ri-blue">
                    <i class="fa-solid fa-user-tie"></i>
                </div>
                <h3>DG Adjoint</h3>
                <p>Validation commandes</p>
            </div>

            <div class="role-card">
                <div class="role-icon ri-green">
                    <i class="fa-solid fa-warehouse"></i>
                </div>
                <h3>Gestionnaire</h3>
                <p>Stock & BL / MT</p>
            </div>

            <div class="role-card">
                <div class="role-icon ri-orange">
                    <i class="fa-solid fa-truck"></i>
                </div>
                <h3>Chauffeur</h3>
                <p>Tournées livraisons</p>
            </div>

            <div class="role-card">
                <div class="role-icon ri-blue">
                    <i class="fa-solid fa-gas-pump"></i>
                </div>
                <h3>Gérant station</h3>
                <p>Ventes & réceptions</p>
            </div>

            <div class="role-card">
                <div class="role-icon ri-gray">
                    <i class="fa-solid fa-building"></i>
                </div>
                <h3>Client</h3>
                <p>Commandes & suivi BL</p>
            </div>

        </div>
    </section>

    <!-- ── FOOTER ── -->
    <footer class="footer">
        <div class="footer-inner">
            <div class="footer-logo">
                <i class="fa-solid fa-droplet"></i>
                <span>Gaydel Flux</span>
            </div>
        </div>
    </footer>

    `;
}