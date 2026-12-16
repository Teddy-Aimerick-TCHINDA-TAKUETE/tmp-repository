import { Router } from "express";

export function homeRouter() {
    const router = Router();

    router.get("/", (req, res) => {
        res.send("Bienvenue sur TMP API");
    });

    router.get("/about", (req, res) => {
        res.send("About");
    });

    router.get("/status", (req, res) => {
        res.status(200).json({
            "status": "OK"
        });
    });

    router.get("/api", (req, res) => {
        res.status(200).json({
            "home": {
                "GET /": "Message de bienvenue.",
                "GET /about": "About.",
                "GET /status": "Status de l'API.",
                "GET /api": "Liste des routes de l'API.",
            },
            "acces": {
                "public": "home et auth.",
                "USER ou ADMIN": "GET de la liste et de /:id (en-tete Authorization: Bearer <token>). 401 sans token valide.",
                "ADMIN": "POST, PUT, DELETE, /init, /clear et /export. 403 si le role est insuffisant.",
            },
            "auth": {
                "POST /auth/login": "Connexion (body JSON : email, password). Renvoie un token valable 1h. 400 si un champ manque, 401 si identifiants invalides.",
                "POST /auth/logout": "Deconnexion : le client doit supprimer son token.",
                "POST /auth/register": "Inscription avec le role USER (body JSON : nom, prenom, email, password). 400 si email ou password manque, 409 si l'email existe deja.",
            },
            "teachers": {
                "GET /teachers": "Liste des teachers (?bureau=B105 pour filtrer, ?sort=1 pour trier).",
                "GET /teachers/:id": "Teacher d'id :id.",
                "POST /teachers": "Creer un teacher (body JSON : nom, prenom, email, bureau, subjects?).",
                "PUT /teachers/:id": "Modifier le teacher d'id :id.",
                "DELETE /teachers/:id": "Supprimer le teacher d'id :id (et ses subjects).",
                "GET /teachers/init": "Vider puis remplir la table avec les teachers de demonstration.",
                "GET /teachers/clear": "Vider la table des teachers.",
                "GET /teachers/export": "Exporter les teachers dans src/data/teachers.json.",
            },
            "subjects": {
                "GET /subjects": "Liste des subjects (?sort=1 pour trier).",
                "GET /subjects/:id": "Subject d'id :id.",
                "POST /subjects": "Creer un subject (body JSON : code, title, hours, description, teacherId).",
                "PUT /subjects/:id": "Modifier le subject d'id :id.",
                "DELETE /subjects/:id": "Supprimer le subject d'id :id.",
                "GET /subjects/init": "Vider puis remplir la table avec les subjects de demonstration (teachers requis).",
                "GET /subjects/clear": "Vider la table des subjects.",
                "GET /subjects/export": "Exporter les subjects dans src/data/subjects.json.",
            },
            "messages": {
                "GET /messages": "Liste des messages (?sort=1 pour trier).",
                "GET /messages/:id": "Message d'id :id.",
                "POST /messages": "Publier un message (body JSON : title, content).",
                "PUT /messages/:id": "Modifier le message d'id :id.",
                "DELETE /messages/:id": "Supprimer le message d'id :id.",
                "GET /messages/init": "Vider puis remplir la table avec les messages de demonstration.",
                "GET /messages/clear": "Vider la table des messages.",
                "GET /messages/export": "Exporter les messages dans src/data/messages.json.",
            },
        });
    });

    return router;
}