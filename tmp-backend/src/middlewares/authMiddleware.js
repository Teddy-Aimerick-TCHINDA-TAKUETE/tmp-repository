// Verifie le token "Authorization: Bearer <token>" et place { id, role } dans req.user.
export function authenticate(authservice) {
    return (req, res, next) => {
        const [type, token] = (req.headers.authorization ?? "").split(" ");

        if (type !== "Bearer" || !token) {
            return res.status(401).json({ error: "Token absent" });
        }

        try {
            req.user = authservice.verify(token);
        } catch {
            return res.status(401).json({ error: "Token invalide ou expiré" });
        }

        next();
    };
}

// Reserve une route a un role. A utiliser apres authenticate.
export function authorize(role) {
    return (req, res, next) => {
        if (req.user?.role !== role) {
            return res.status(403).json({ error: "Accès interdit" });
        }

        next();
    };
}
