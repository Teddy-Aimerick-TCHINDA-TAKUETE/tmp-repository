export class TeacherRepository {
    constructor(prisma) {
        this.prisma = prisma;
    }

    async findAll() {
        return await this.prisma.teacher.findMany();
    }

    async findById(id) {
        return await this.prisma.teacher.findUnique({
            where: {
                id: id,
            },
        });
    }

    async findByEmail(email) {
        return await this.prisma.teacher.findUnique({
            where: {
                email: email,
            },
        });
    }

    async create(teacher) {
        return await this.prisma.teacher.create({
            data: teacher,
            include: { subjects: true },
        });
    }

    async update(id, data) {
        return await this.prisma.teacher.update({
            where: {
                id: id,
            },
            data: data,
        });
    }

    async delete(id) {
        return await this.prisma.teacher.delete({
            where: {
                id: id,
            },
        });
    }

    async deleteAll() {
        return await this.prisma.teacher.deleteMany();
    }

}