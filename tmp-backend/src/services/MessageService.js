import { readFile, writeFile, access, constants } from "node:fs/promises";
import { Message } from "../models/Message.js";
import { MessageRepository } from "../repositories/MessageRepository.js";

export class MessageService {
    constructor(prisma) {
        this.prisma = prisma;
        this.messageRepository = new MessageRepository(prisma);
        this.chemin = "src/data/messages.json";
    }

    async exists(id) {
        return Boolean(await this.messageRepository.findById(id));
    }

    async createMessage(message) {
        try {
            // Pas d'id : il est attribue par la base (autoincrement).
            const { title, content } = message;
            return await this.messageRepository.create({ title, content });
        } catch (error) {
            throw new Error(`Echec de la creation du message de titre : ${message.title}`);
        }
    }

    async deleteMessage(id) {
        if (!(await this.exists(id))) {
            throw new Error(`Echec de la suppression du message d'id : ${id}`);
        }
        await this.messageRepository.delete(id);
        return String("Suppression resussit pour le message d'id : " + id);
    }

    async updateMessage(id, data) {
        if (!(await this.exists(id))) {
            throw new Error(`Echec de la mise a jour du message d'id : ${id}`);
        }
        await this.messageRepository.update(id, data);
        return await this.messageRepository.findById(id);
    }

    async loadMessages() {
        return await this.messageRepository.findAll();
    }

    async loadMessageById(id) {
        if (!(await this.exists(id))) {
            throw new Error(`Echec du chargement du message d'id : ${id}`);
        }
        return await this.messageRepository.findById(id);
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

        for (const { id, title, content, createdAt } of liste) {
            await this.createMessage(new Message(id, title, content, createdAt));
        }
    }

    async exportData() {
        const messages = await this.messageRepository.findAll();
        await writeFile(this.chemin, JSON.stringify(messages), "utf-8");
        console.log("La liste des messages a été exporté avec succées");
    }

    async count() {
        const messages = await this.messageRepository.findAll();
        return messages.length;
    }

    async clear() {
        await this.messageRepository.deleteAll();
    }

    async reset() {
        await this.messageRepository.reset();
    }
}