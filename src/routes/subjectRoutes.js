import { Router } from "express";
import { authorize } from "../middlewares/authMiddleware.js";
import { initSubjects } from "../data/seed.js";

export function subjectRouter(service, teacherservice) {
    const router = Router();

    router.get("/init", authorize("ADMIN"), async (req, res) => {
        try {
            await initSubjects(service, teacherservice);
            res.status(200).json({ message: "La bd compte : " + await service.count() + " subject(s)." });
        } catch (error) {
            console.error(error.message);
            res.status(500).json({ error: error.message });
        }
    });

    router.get("/export", authorize("ADMIN"), async (req, res) => {
        try {
            await service.exportData();
            res.status(200).json({ message: "La liste des subjects a été exporté avec succées" });
        } catch (error) {
            console.error(error.message);
            res.status(500).json({ error: error.message });
        }
    });

    router.get("/clear", authorize("ADMIN"), async (req, res) => {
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

    router.post("/", authorize("ADMIN"), async (req, res) => {
        try {
            const newSubject = req.body;
            const subject = await service.createSubject(newSubject);

            res.status(200).json(subject);
        } catch (error) {
            console.error(error.message);
            res.status(500).json({ error: error.message });
        }
    });

    router.put("/:id", authorize("ADMIN"), async (req, res) => {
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

    router.delete("/:id", authorize("ADMIN"), async (req, res) => {
        try {
            const id = req.params.id.replace(/^:/, "");
            const message = await service.deleteSubject(Number.parseInt(id, 10));
            res.status(200).json({ message: message });
        } catch (error) {
            console.error(error.message);
            res.status(500).json({ error: error.message });
        }
    });

    return router;
}