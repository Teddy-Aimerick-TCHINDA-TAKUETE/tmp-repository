import { Router } from "express";
import { init } from "../app.js";

export function teacherRouter(service) {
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
            "/teachers": "Liste des teachers.",
            "/teachers/:id": "Teacher d'id ':id'.",
            "/about": "About.",
            "/status": "Status de la connexion."
        });
    });

    router.get("/init", async (req, res) => {
        try {
            await init(service);
            res.status(200).json({ message: "Le tableau compte : " + await service.count() + " element(s)." });
        } catch (error) {
            console.error(error.message);
            res.status(500).json({ error: error.message });
        }
    });

    router.get("/export", async (req, res) => {
        try {
            await service.exportData();
            res.status(200).json({ message: "La liste des teachers a été exporté avec succées" });
        } catch (error) {
            console.error(error.message);
            res.status(500).json({ error: error.message });
        }
    });

    router.get("/clear", async (req, res) => {
        try {
            await service.clear();
            res.status(200).json({ message: "La bd a bien ete vider des teachers." });
        } catch (error) {
            console.error(error.message);
            res.status(500).json({ error: error.message });
        }
    });

    router.get("/", async (req, res) => {
        try {
            const bureau = req.query.bureau;
            const sort = req.query.sort;
            const teachers = await service.loadTeachers();
            if (sort) {
                teachers.sort((t1, t2) => t1.nom - t2.nom);
            }
            if (bureau) {
                res.status(200).json(teachers.filter((teacher) => teacher.bureau === bureau));
            } else {
                res.status(200).json(teachers);
            }
        } catch (error) {
            console.error(error.message);
            res.status(500).json({ error: error.message });
        }
    });

    router.get("/:id", async (req, res) => {
        try {
            const id = req.params.id.replace(/^:/, "");
            const teacher = await service.loadTeacherById(Number.parseInt(id, 10));

            if (!teacher) {
                return res.status(404).json({ error: `Teacher non trouver pour l'id : ${id}` });
            }

            res.status(200).json(teacher);
        } catch (error) {
            console.error(error.message);
            res.status(500).json({ error: error.message });
        }
    });

    router.post("/", async (req, res) => {
        try {
            const newTeacher = req.body;
            const teacher = await service.createTeacher(newTeacher);

            res.status(200).json(teacher);
        } catch (error) {
            console.error(error.message);
            res.status(500).json({ error: error.message });
        }
    });

    router.put("/:id", async (req, res) => {
        try {
            const id = req.params.id.replace(/^:/, "");
            const newTeacher = req.body;
            const teacher = await service.updateTeacher(Number.parseInt(id, 10), newTeacher);

            if (!teacher) {
                return res.status(404).json({ error: `Teacher non trouver pour l'id : ${id}` });
            }

            res.status(200).json(teacher);
        } catch (error) {
            console.error(error.message);
            res.status(500).json({ error: error.message });
        }
    });

    router.delete("/:id", async (req, res) => {
        try {
            const id = req.params.id.replace(/^:/, "");
            const message = await service.deleteTeacher(Number.parseInt(id, 10));
            res.status(404).json({ message: message });
        } catch (error) {
            console.error(error.message);
            res.status(500).json({ error: error.message });
        }
    });

    return router;
}