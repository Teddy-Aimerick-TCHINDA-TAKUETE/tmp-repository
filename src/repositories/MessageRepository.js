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

}