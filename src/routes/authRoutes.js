import { Router } from "express";

export function authRouter(service) {
    const router = Router();

    router.post("/login", async (req, res) => {
        try {
            // req.body est undefined si la requete n'a pas de body JSON
            const { email, password } = req.body ?? {};

            if (!email || !password) {
                return res.status(400).json({ error: "Les champs email et password sont obligatoires" });
            }

            // service.loadTeacherByEmail(email);

            if (email === "admin@tmp.fr" && password === "secret") {
                res.status(200).json({
                    "message": "Connexion autorisée"
                });
            } else {
                res.status(401).json({
                    "error": "Identifiants invalides"
                });
            }
        } catch (error) {
            console.error(error.message);
            res.status(500).json({ error: error.message });
        }
    });

    router.post("/logout", async (req, res) => {
        try {
            res.status(200).json({
                "message": "Déconnexion réussie"
            });
        } catch (error) {
            console.error(error.message);
            res.status(500).json({ error: error.message });
        }
    });

    router.post("/register", async (req, res) => {
        try {
            // req.body est undefined si la requete n'a pas de body JSON
            const { email, password } = req.body ?? {};

            if (!email || !password) {
                return res.status(400).json({ error: "Les champs email et password sont obligatoires" });
            }

            // service.loadTeacherByEmail(email);

            if (email === "admin@tmp.fr" && password === "secret") {
                res.status(200).json({
                    "message": "Registration réussie"
                });
            } else {
                res.status(401).json({
                    "error": "Identifiants invalides"
                });
            }
        } catch (error) {
            console.error(error.message);
            res.status(500).json({ error: error.message });
        }
    });

    return router;
}