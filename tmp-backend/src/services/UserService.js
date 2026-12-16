import { readFile, writeFile, access, constants } from "node:fs/promises";
import { User } from "../models/User.js";
import { UserRepository } from "../repositories/UserRepository.js";

export class UserService {
    constructor(prisma) {
        this.prisma = prisma;
        this.userRepository = new UserRepository(prisma);
        this.chemin = "src/data/users.json";
    }

    async exists(id) {
        return Boolean(await this.userRepository.findById(id));
    }

    async existsByEmail(email) {
        return Boolean(await this.userRepository.findByEmail(email));
    }

    async createUser(user) {
        if ((await this.existsByEmail(user.email))) {
            throw new Error(`Echec de la creation du user d'email : ${user.email}`);
        }
        // Pas d'id : il est attribue par la base (autoincrement).
        const data = {
            nom: user.nom,
            prenom: user.prenom,
            email: user.email,
            password: user.password,
            role: user.role ?? "USER",
        };
        await this.userRepository.create(data);
        return await this.userRepository.findByEmail(user.email);
    }

    async deleteUser(id) {
        if (!(await this.exists(id))) {
            throw new Error(`Echec de la suppression du user d'id : ${id}`);
        }
        await this.userRepository.delete(id);
        return String("Suppression resussit pour le user d'id : " + id);
    }

    async updateUser(id, data) {
        if (!(await this.exists(id))) {
            throw new Error(`Echec de la mise a jour du user d'id : ${id}`);
        }
        await this.userRepository.update(id, data);
        return await this.userRepository.findById(id);
    }

    async loadUsers() {
        return await this.userRepository.findAll();
    }

    async loadUserById(id) {
        if (!(await this.exists(id))) {
            throw new Error(`Echec du chargement du user d'id : ${id}`);
        }
        return await this.userRepository.findById(id);
    }

    async loadUserByEmail(email) {
        const user = await this.userRepository.findByEmail(email);
        if (!user) {
            throw new Error(`Echec du chargement du user d'email : ${email}`);
        }
        return user;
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

        for (const { id, nom, prenom, email, password, role } of liste) {
            await this.createUser(new User(id, nom, prenom, email, password, role));
        }
    }

    async exportData() {
        const users = await this.userRepository.findAll();
        await writeFile(this.chemin, JSON.stringify(users), "utf-8");
        console.log("La liste des users a été exporté avec succées");
    }

    async count() {
        const users = await this.userRepository.findAll();
        return users.length;
    }

    async clear() {
        await this.userRepository.deleteAll();
    }

    async reset() {
        await this.userRepository.reset();
    }
}