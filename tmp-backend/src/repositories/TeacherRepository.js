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

    async reset() {
        // Vide la table et remet le compteur d'id a 1.
        // CASCADE vide aussi "Subject" (cle etrangere) et remet son compteur a 1.
        return await this.prisma.$executeRawUnsafe('TRUNCATE TABLE "Teacher" RESTART IDENTITY CASCADE;');
    }

}