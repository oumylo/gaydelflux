const jsonServer  = require("json-server");
const path        = require("path");

const server      = jsonServer.create();
const router      = jsonServer.router(path.join(__dirname, "db.json"));
const middlewares = jsonServer.defaults({
    static: path.join(__dirname, "public")
});

server.use(middlewares);
server.use(jsonServer.bodyParser);

/* ───────── LOGIN ───────── */
server.post("/api/login", (req, res) => {
    const users = router.db.get("users").value();
    const { login, password } = req.body;

    if (!login || !password)
        return res.json({ success: false, message: "Champs manquants" });

    const user = users.find(u =>
        (u.email === login || u.matricule === login) && u.password === password
    );

    if (!user)
        return res.json({ success: false, message: "Identifiants incorrects" });

    const { password: _, ...safeUser } = user;
    res.json({ success: true, user: safeUser });
});

/* ───────── REGISTER CLIENT ───────── */
server.post("/api/register/client", (req, res) => {
    const db    = router.db;
    const users = db.get("users").value();
    const { nom, prenom, email, password } = req.body;

    if (!nom || !prenom || !email || !password)
        return res.json({ success: false, message: "Champs obligatoires" });

    if (users.find(u => u.email === email))
        return res.json({ success: false, message: "Email déjà utilisé" });

    db.get("users").push({
        id: Date.now(),
        role: "client",
        nom, prenom, email, password
    }).write();

    res.json({ success: true, message: "Client créé" });
});

/* ───────── REGISTER STAFF ───────── */
server.post("/api/register/staff", (req, res) => {
    const db    = router.db;
    const users = db.get("users").value();
    const { nom, prenom, matricule, role, station, typeStation, plaque, password } = req.body;

    const rolesAutorises = ["chauffeur", "gerant_station", "gerant_stock"];
    if (!rolesAutorises.includes(role))
        return res.json({ success: false, message: "Rôle invalide" });

    if (!nom || !prenom || !matricule || !password)
        return res.json({ success: false, message: "Champs manquants" });

    if (users.find(u => u.matricule === matricule))
        return res.json({ success: false, message: "Matricule déjà utilisé" });

    if (role === "chauffeur" && !plaque)
        return res.json({ success: false, message: "Plaque obligatoire" });

    if (role === "gerant_station" && (!station || !typeStation))
        return res.json({ success: false, message: "Station et type obligatoires" });

    const newUser = { id: Date.now(), role, nom, prenom, matricule, password };
    if (role === "chauffeur")      newUser.plaque = plaque;
    if (role === "gerant_station") {
        newUser.station     = station;
        newUser.typeStation = typeStation;
    }

    db.get("users").push(newUser).write();
    res.json({ success: true, message: `Compte ${role} créé` });
});

/* ───────── GET ALL USERS (page utilisateurs) ───────── */
server.get("/api/users", (req, res) => {
    const users = router.db.get("users").value();
    const safeUsers = users.map(({ password, ...u }) => u);
    res.json({ success: true, users: safeUsers });
});

/* ───────── ROUTES CRUD json-server ───────── */
server.use("/api", router);

/* ───────── DÉMARRAGE ───────── */
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`✅ JSON Server running on http://localhost:${PORT}`);
});

module.exports = server;
