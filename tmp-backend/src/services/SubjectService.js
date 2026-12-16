import { readFile, writeFile, access, constants } from "node:fs/promises";
import { Subject } from "../models/Subject.js";
import { SubjectRepository } from "../repositories/SubjectRepository.js";

export class SubjectService {
    constructor(prisma) {
        this.prisma = prisma;
        this.subjectRepository = new SubjectRepository(prisma);
        this.chemin = "src/data/subjects.json";
    }

    async exists(id) {
        return Boolean(await this.subjectRepository.findById(id));
    }

    async existsByCode(code) {
        return Boolean(await this.subjectRepository.findByCode(code));
    }

    async createSubject(subject) {
        if ((await this.existsByCode(subject.code))) {
            throw new Error(`Echec de la creation du subject de code : ${subject.code}`);
        }
        // Pas d'id : il est attribue par la base (autoincrement).
        const { code, title, hours, description, teacherId } = subject;
        return await this.subjectRepository.create({ code, title, hours, description, teacherId });
    }

    async deleteSubject(id) {
        if (!(await this.exists(id))) {
            throw new Error(`Echec de la suppression du subject d'id : ${id}`);
        }
        await this.subjectRepository.delete(id);
        return String("Suppression resussit pour le subject d'id : " + id);
    }

    async updateSubject(id, data) {
        if (!(await this.exists(id))) {
            throw new Error(`Echec de la mise a jour du subject d'id : ${id}`);
        }
        await this.subjectRepository.update(id, data);
        return await this.subjectRepository.findById(id);
    }

    async loadSubjects() {
        return await this.subjectRepository.findAll();
    }

    async loadSubjectById(id) {
        if (!(await this.exists(id))) {
            throw new Error(`Echec du chargement du subject d'id : ${id}`);
        }
        return await this.subjectRepository.findById(id);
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

        for (const { id, code, title, hours, description, teacherId, teacher } of liste) {
            await this.createSubject(new Subject(id, code, title, hours, description, teacherId, teacher));
        }
    }

    async exportData() {
        const subjects = await this.subjectRepository.findAll();
        await writeFile(this.chemin, JSON.stringify(subjects), "utf-8");
        console.log("La liste des subjects a été exporté avec succées");
    }

    async count() {
        const subjects = await this.subjectRepository.findAll();
        return subjects.length;
    }

    async clear() {
        await this.subjectRepository.deleteAll();
    }

    async reset() {
        await this.subjectRepository.reset();
    }
}