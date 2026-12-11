export class MessageRepository {
    constructor(prisma) {
        this.prisma = prisma;
    }

    async findAll() {
        return await this.prisma.message.findMany();
    }

    async findById(id) {
        return await this.prisma.message.findUnique({
            where: {
                id: id,
            },
        });
    }

    async create(message) { 
        return await this.prisma.message.create({
            data: message,
        });
    }

    async update(id, data) { 
        return await this.prisma.message.update({
            where: {
                id: id,
            },
            data: data,
        });
    }

    async delete(id) { 
        return await this.prisma.message.delete({
            where: {
                id: id,
            },
        });
    }

    async deleteAll() {
        return await this.prisma.message.deleteMany();
    }

    async reset() {
        // Vide la table et remet le compteur d'id a 1.
        return await this.prisma.$executeRawUnsafe('TRUNCATE TABLE "Message" RESTART IDENTITY;');
    }

}