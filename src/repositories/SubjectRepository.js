export class SubjectRepository {
    constructor(prisma) {
        this.prisma = prisma;
    }

    async findAll() {
        return await this.prisma.subject.findMany();
    }

    async findById(id) {
        return await this.prisma.subject.findUnique({
            where: {
                id: id,
            },
        });
    }

    async findByCode(code) {
        return await this.prisma.subject.findUnique({
            where: {
                code: code,
            },
        });
    }

    async create(subject) { 
        return await this.prisma.subject.create({
            data: subject,
        });
    }

    async update(id, data) { 
        return await this.prisma.subject.update({
            where: {
                id: id,
            },
            data: data,
        });
    }

    async delete(id) { 
        return await this.prisma.subject.delete({
            where: {
                id: id,
            },
        });
    }

    async deleteAll() {
        return await this.prisma.subject.deleteMany();
    }

}