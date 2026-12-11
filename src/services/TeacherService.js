import { readFile, writeFile, access, constants } from "node:fs/promises";
import { Teacher } from "../models/Teacher.js";
import { TeacherRepository } from "../repositories/TeacherRepository.js";

export class TeacherService {
    constructor(prisma) {
        this.prisma = prisma;
        this.teacherRepository = new TeacherRepository(prisma);
        this.chemin = "src/data/teachers.json";
    }

    async exists(id) {
        return Boolean(await this.teacherRepository.findById(id));
    }

    async existsByEmail(email) {
        return Boolean(await this.teacherRepository.findByEmail(email));
    }

    async createTeacher(teacher) {
        if ((await this.existsByEmail(teacher.email))) {
            throw new Error(`Echec de la creation du teacher d'email : ${teacher.email}`);
        }
        // Pas d'id : il est attribue par la base (autoincrement).
        const data = {
            nom: teacher.nom,
            prenom: teacher.prenom,
            email: teacher.email,
            bureau: teacher.bureau,
        };
        if (Array.isArray(teacher.subjects) && teacher.subjects.length > 0) {
            data.subjects = {
                create: teacher.subjects.map(({ code, title, hours, description, }) => ({
                    code,
                    title,
                    hours,
                    description,
                })),
            };
        }
        await this.teacherRepository.create(data);
        return await this.teacherRepository.findByEmail(teacher.email);
    }

    async deleteTeacher(id) {
        if (!(await this.exists(id))) {
            throw new Error(`Echec de la suppression du teacher d'id : ${id}`);
        }
        await this.teacherRepository.delete(id);
        return String("Suppression resussit pour le teacher d'id : " + id);
    }

    async updateTeacher(id, data) {
        if (!(await this.exists(id))) {
            throw new Error(`Echec de la mise a jour du teacher d'id : ${id}`);
        }
        await this.teacherRepository.update(id, data);
        return await this.teacherRepository.findById(id);
    }

    async loadTeachers() {
        return await this.teacherRepository.findAll();
    }

    async loadTeacherById(id) {
        if (!(await this.exists(id))) {
            throw new Error(`Echec du chargement du teacher d'id : ${id}`);
        }
        return await this.teacherRepository.findById(id);
    }

    async loadTeacherByEmail(email) {
        const teacher = await this.teacherRepository.findByEmail(email);
        if (!teacher) {
            throw new Error(`Echec du chargement du teacher d'email : ${email}`);
        }
        return teacher;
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

        for (const { id, nom, prenom, email, bureau, subjects } of liste) {
            await this.createTeacher(new Teacher(id, nom, prenom, email, bureau, subjects));
        }
    }

    async exportData() {
        const teachers = await this.teacherRepository.findAll();
        await writeFile(this.chemin, JSON.stringify(teachers), "utf-8");
        console.log("La liste des teachers a été exporté avec succées");
    }

    async count() {
        const teachers = await this.teacherRepository.findAll();
        return teachers.length;
    }

    async clear() {
        await this.teacherRepository.deleteAll();
    }

    async reset() {
        await this.teacherRepository.reset();
    }
}