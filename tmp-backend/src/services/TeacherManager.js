import { readFile, writeFile, access, constants } from "node:fs/promises";
import { Teacher } from "../models/Teacher.js";

export class TeacherManager {

    constructor() {
        this.teachers = [];
        this.chemin = "src/data/teachers.json";
    }

    exists(id) {
        return this.teachers.some((teacher) => teacher.id === id);
    }

    existsByEmail(email) {
        return this.teachers.some((teacher) => teacher.email === email);
    }

    findAll() {
        console.table(this.teachers);
    }

    findById(id) {
        if(!this.exists(id)){
            console.log("Il n'existe pas de teacher avec cet id : ", id);
            return;
        }
        return this.teachers.find((teacher) => teacher.id === id);
    }

    findByEmail(email) {
        if(!this.exists(id)){
            console.log("Il n'existe pas de teacher avec cet email : ", email);
            return;
        }
        return this.teachers.find((teacher) => teacher.email === email);
    }

    findByOffice(office) {
        return this.teachers.filter((teacher) => teacher.bureau === office);
    }

    findByLastName(lastName) {
        return this.teachers.filter((teacher) => teacher.nom.toLowerCase().includes(lastName.toLowerCase()));
    }

    findByFirstName(firstName) {
        return this.teachers.filter((teacher) => teacher.prenom.toLowerCase().includes(firstName.toLowerCase()));
    }

    findByKeyWord(keyWord) {
        return this.teachers.filter((teacher) => teacher.email.toLowerCase().includes(keyWord.toLowerCase()) || 
                                                 teacher.nom.toLowerCase().includes(keyWord.toLowerCase()) ||
                                                 teacher.prenom.toLowerCase().includes(keyWord.toLowerCase()));
    }

    search(criteria) {
        return this.teachers.filter((teacher) => teacher.nom.toLowerCase().includes(criteria.nom.toLowerCase()) || 
                                                 teacher.bureau.toLowerCase().includes(criteria.bureau.toLowerCase()));
    }

    getAllNames() {
        return this.teachers.map((teacher) => teacher.nom);
    }

    sanitizeTeacher(id_teacher){
        if(this.exists(id_teacher)){
            console.log("Il existe deja un teacher avec cet id : ", id_teacher);
            return;
        }
        const {id, ...sanitize} = this.findById(id_teacher);

        return sanitize
    }

    teacherPreview(id) {
        if(this.exists(id)){
            console.log("Il existe deja un teacher avec cet id : ", id);
            return;
        }
        const {nom, prenom, email, bureau} = this.findById(id);

        const nom_complet = nom + " " + prenom;

        return {nom_complet, email, bureau, telephone}
    }

    cloneTeacher(id) {
        if(this.exists(id)){
            console.log("Il existe deja un teacher avec cet id : ", id);
            return;
        }

        const copy = {...this.findById(id)};
        return copy;
    }

    duplicateTeacher(id) {
        if(this.exists(id)){
            console.log("Il existe deja un teacher avec cet id : ", id);
            return;
        }

        const duplicate = {...this.findById(id)};
        duplicate.id = this.teachers.at(-1).id + 1;

        return duplicate;
    }

    sortByOffice() {
        return this.teachers.map((teacher) => teacher.bureau).sort((a, b) => a - b);
    }

    create(teacher) {
        if(this.exists(teacher.id)){
            console.log("Il existe deja un teacher avec cet id : ", teacher.id);
            return;
        }
        this.teachers.push(teacher);
        console.log("Creation du teacher d'id : ", teacher.id);
    }

    createTeacherCopy(teacherData) {
        if(this.exists(teacherData.id)){
            console.log("Il existe deja un teacher avec cet id : ", teacherData.id);
            return;
        }
        const teacher = {...teacherData};
        this.teachers.push(teacher);
        console.log("Creation du teacher d'id : ", teacher.id);
    }

    delete(id) {

        if(!this.exists(id)){
            console.log("Il n'existe pas de teacher avec cet id : ", id);
            return;
        }

        const index = this.teachers.findIndex((teacher) => teacher.id === id);

        if (index !== -1) {
            this.teachers.splice(index, 1);
        }

        console.log("Suppression resussit pour le teacher d'id : ", id);
    }

    update(id, data) {

        if(!this.exists(id)){
            console.log("Il n'existe pas de teacher avec cet id : ", id);
            return;
        }

        const index = this.teachers.findIndex((teacher) => teacher.id === id);

        this.teachers[index] = {...id, ...data};

        console.log("Mise a jour resussit pour le teacher d'id : ", id);
    }

    mergeTeacherData(id, data) {

        if(!this.exists(id)){
            console.log("Il n'existe pas de teacher avec cet id : ", id);
            return;
        }

        const teacher = this.teachers.find((teacher) => teacher.id === id);
        const mergeTeacher = { ...teacher, ...data};
        this.update(id,mergeTeacher);
    }

    count() {
        return this.teachers.length;
    }

    countByOffice(office) {
        return this.findByOffice(office).length;
    }

    async fichierExiste() {
        try {
            await access(this.chemin, constants.F_OK);
            return true;
        } catch {
            return false;
        }
    }

    async importData() {
        const json = await readFile(this.chemin, "utf-8");
        const data = JSON.parse(json);
        const liste = Array.isArray(data) ? data : [];

        this.teachers = liste.map(
            ({ id, nom, prenom, email, bureau, telephone }) =>
                new Teacher(id, nom, prenom, email, bureau, telephone)
        );
    }

    async exportData(){
        await writeFile(this.chemin, JSON.stringify(this.teachers), "utf-8");
        console.log("La liste des teachers a été exporté avec succées");
    }

    displayStatistics() {
        console.log("Il y a ",this.count(), " teacher(s) au total.");

        console.log("La liste des bureaux est : ");
        const bureaux = this.teachers.map((t) => t.bureau);
        console.table(bureaux); 

        console.log("La liste des teachers est : ");
        const noms = this.teachers.map((t) => t.nom + " " + t.prenom);
        console.table(noms); 
    }

    clear() {
        this.teachers = [];
        console.log("Le tableau a bien ete vider.")
    }
}