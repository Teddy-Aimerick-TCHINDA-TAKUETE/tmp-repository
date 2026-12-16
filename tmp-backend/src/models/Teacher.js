import mongoose from "mongoose";

export class Teacher {

    constructor(id, nom, prenom, email, bureau, subjects = undefined) {

        this.id = id;
        this.nom = nom;
        this.prenom = prenom;
        this.email = email;
        this.bureau = bureau;
        this.subjects = Array.isArray(subjects) ? subjects : [];
    }
}

const teacherSchema = new mongoose.Schema({
    nom: String,
    prenom: String,
    email: { type: String, unique: true, required: true, },
    bureau: String,
}, { timestamps: true }); // createdAt et updatedAt geres automatiquement

export default mongoose.model("Teacher", teacherSchema);