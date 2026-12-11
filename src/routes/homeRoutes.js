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
            "api": "OK"
        });
    });

    return router;
}