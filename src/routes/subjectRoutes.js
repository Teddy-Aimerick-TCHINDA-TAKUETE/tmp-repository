import { Router } from "express";
// import { reset } from "../app.js";

export function subjectRouter(service) {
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
            "/subjects": "Liste des subjects.",
            "/subjects/:id": "Subject d'id ':id'.",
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
            res.status(200).json({ message: "La liste des subjects a été exporté avec succées" });
        } catch (error) {
            console.error(error.message);
            res.status(500).json({ error: error.message });
        }
    });

    router.get("/clear", async (req, res) => {
        try {
            await service.clear();
            res.status(200).json({ message: "La bd a bien ete vider des subjects." });
        } catch (error) {
            console.error(error.message);
            res.status(500).json({ error: error.message });
        }
    });

    router.get("/", async (req, res) => {
        try {
            const sort = req.query.sort;
            const subjects = await service.loadSubjects();
            if (sort) {
                subjects.sort((s1, s2) => s1.title - s2.title);
            }
            res.status(200).json(subjects);
        } catch (error) {
            console.error(error.message);
            res.status(500).json({ error: error.message });
        }
    });

    router.get("/:id", async (req, res) => {
        try {
            const id = req.params.id.replace(/^:/, "");
            const subject = await service.loadSubjectById(Number.parseInt(id, 10));

            if (!subject) {
                return res.status(404).json({ error: `Subject non trouver pour l'id : ${id}` });
            }

            res.status(200).json(subject);
        } catch (error) {
            console.error(error.message);
            res.status(500).json({ error: error.message });
        }
    });

    router.post("/", async (req, res) => {
        try {
            const newSubject = req.body;
            const subject = await service.createSubject(newSubject);

            res.status(200).json(subject);
        } catch (error) {
            console.error(error.message);
            res.status(500).json({ error: error.message });
        }
    });

    router.put("/:id", async (req, res) => {
        try {
            const id = req.params.id.replace(/^:/, "");
            const newSubject = req.body;
            const subject = await service.updateSubject(Number.parseInt(id, 10), newSubject);

            if (!subject) {
                return res.status(404).json({ error: `Subject non trouver pour l'id : ${id}` });
            }

            res.status(200).json(subject);
        } catch (error) {
            console.error(error.message);
            res.status(500).json({ error: error.message });
        }
    });

    router.delete("/:id", async (req, res) => {
        try {
            const id = req.params.id.replace(/^:/, "");
            const message = await service.deleteSubject(Number.parseInt(id, 10));
            res.status(404).json({ message: message });
        } catch (error) {
            console.error(error.message);
            res.status(500).json({ error: error.message });
        }
    });

    return router;
}