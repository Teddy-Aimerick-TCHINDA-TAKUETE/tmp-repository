import jwt from "jsonwebtoken";
import "dotenv/config";

export class AuthService {
    authenticate(user) {
        const secret = process.env.JWT_SECRET;
        const token = jwt.sign(
            {
                id: user.id,
                role: user.role,
            },
            secret, {
            expiresIn: "1h",
        });

        return token;
    }

    authorize(token,role) {
        return this.verify(token).role === role;
    }

    verify(token) {
        const secret = process.env.JWT_SECRET;
        return jwt.verify(token, secret);
    }
}