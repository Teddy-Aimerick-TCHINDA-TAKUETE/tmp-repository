import mongoose from "mongoose";

export class User {

    constructor(id, nom, prenom, email, password, role) {

        this.id = id;
        this.nom = nom;
        this.prenom = prenom;
        this.email = email;
        this.password = password;
        this.role = role;
    }
}

const userSchema = new mongoose.Schema({
    nom: String,
    prenom: String,
    email: { type: String, unique: true, required: true, },
    password: String,
    role: String,
}, { timestamps: true }); // createdAt et updatedAt geres automatiquement

export default mongoose.model("User", userSchema);