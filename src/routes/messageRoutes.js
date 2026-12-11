import { Router } from "express";
// import { reset } from "../app.js";

export function messageRouter(service) {
    const router = Router();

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
            "/": "Route Home",
            "/messages": "Liste des messages.",
            "/messages/:id": "Message d'id ':id'.",
            "/about": "About.",
            "/status": "Status de la connexion."
        });
    });

    router.get("/init", async (req, res) => {
        // try {
        //     await reset(service);
        //     res.status(200).json({ message: "Le tableau compte : " + await service.count() + " element(s)." });
        // } catch (error) {
        //     console.error(error.message);
        //     res.status(500).json({ error: error.message });
        // }
    });

    router.get("/export", async (req, res) => {
        try {
            await service.exportData();
            res.status(200).json({ message: "La liste des messages a été exporté avec succées" });
        } catch (error) {
            console.error(error.message);
            res.status(500).json({ error: error.message });
        }
    });

    router.get("/clear", async (req, res) => {
        try {
            await service.clear();
            res.status(200).json({ message: "La bd a bien ete vider des messages." });
        } catch (error) {
            console.error(error.message);
            res.status(500).json({ error: error.message });
        }
    });

    router.get("/", async (req, res) => {
        try {
            const sort = req.query.sort;
            const messages = await service.loadMessages();
            if (sort) {
                messages.sort((m1, m2) => m1.title - m2.title);
            }
            res.status(200).json(messages);
        } catch (error) {
            console.error(error.message);
            res.status(500).json({ error: error.message });
        }
    });

    router.get("/:id", async (req, res) => {
        try {
            const id = req.params.id.replace(/^:/, "");
            const message = await service.loadMessageById(Number.parseInt(id, 10));

            if (!message) {
                return res.status(404).json({ error: `Message non trouver pour l'id : ${id}` });
            }

            res.status(200).json(message);
        } catch (error) {
            console.error(error.message);
            res.status(500).json({ error: error.message });
        }
    });

    router.post("/", async (req, res) => {
        try {
            const newMessage = req.body;
            const message = await service.createMessage(newMessage);

            res.status(200).json(message);
        } catch (error) {
            console.error(error.message);
            res.status(500).json({ error: error.message });
        }
    });

    router.put("/:id", async (req, res) => {
        try {
            const id = req.params.id.replace(/^:/, "");
            const newMessage = req.body;
            const message = await service.updateMessage(Number.parseInt(id, 10), newMessage);

            if (!message) {
                return res.status(404).json({ error: `Message non trouver pour l'id : ${id}` });
            }

            res.status(200).json(message);
        } catch (error) {
            console.error(error.message);
            res.status(500).json({ error: error.message });
        }
    });

    router.delete("/:id", async (req, res) => {
        try {
            const id = req.params.id.replace(/^:/, "");
            const message = await service.deleteMessage(Number.parseInt(id, 10));
            res.status(404).json({ message: message });
        } catch (error) {
            console.error(error.message);
            res.status(500).json({ error: error.message });
        }
    });

    return router;
}