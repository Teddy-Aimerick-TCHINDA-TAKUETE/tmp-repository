import { Router } from "express";

export function authRouter(authservice, userservice) {
    const router = Router();

    router.post("/login", async (req, res) => {
        try {

            const { email, password } = req.body ?? {};

            if (!email || !password) {
                return res.status(400).json({ error: "Les champs email et password sont obligatoires" });
            }

            if (!(await userservice.existsByEmail(email))) {
                return res.status(401).json({ error: "Identifiants invalides" });
            }
            const user = await userservice.loadUserByEmail(email);

            if (password === user.password) {
                const token = authservice.authenticate(user);
                res.status(200).json({
                    "message": "Connexion autorisée",
                    "token": token,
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

            const user = req.body ?? {};

            if (!user.email || !user.password) {
                return res.status(400).json({ error: "Les champs email et password sont obligatoires" });
            }

            if (await userservice.existsByEmail(user.email)) {
                return res.status(409).json({ error: "Cet email est déjà utilisé" });
            }

            // Le role n'est jamais choisi par le client, sinon n'importe qui pourrait s'inscrire en ADMIN.
            const newUser = await userservice.createUser({ ...user, role: "USER" });

            newUser.password = "";

            res.status(200).json(newUser);
        } catch (error) {
            console.error(error.message);
            res.status(500).json({ error: error.message });
        }
    });

    return router;
}