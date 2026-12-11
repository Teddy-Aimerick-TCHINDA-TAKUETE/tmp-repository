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