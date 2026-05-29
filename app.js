const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

/* =======================
   CONNEXION
======================= */
app.post("/connexion", (req, res) => {
    const { identifiant, mot_de_passe } = req.body;
    if (identifiant === "LenaGN" && mot_de_passe === "Lgn147Iy") {
        res.json({
            utilisateur: {
                identifiant: identifiant
            }
        });
    } else {
        res.status(401).json({
            message: "Identifiants incorrects"
        });
    }
});

/* =======================
   CONTACT
======================= */
app.post("/contact", (req, res) => {
    const { nom, email, message } = req.body;
    console.log(nom, email, message);
    res.json({
        message: "Message reçu"
    });
});

/* =======================
   LANCEMENT SERVEUR
======================= */
app.listen(3000, () => {
    console.log("Serveur démarré sur https://organize-it-api.onrender.com/");
});