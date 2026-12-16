export class UserRepository {
    constructor(prisma) {
        this.prisma = prisma;
    }

    async findAll() {
        return await this.prisma.user.findMany();
    }

    async findById(id) {
        return await this.prisma.user.findUnique({
            where: {
                id: id,
            },
        });
    }

    async findByEmail(email) {
        return await this.prisma.user.findUnique({
            where: {
                email: email,
            },
        });
    }

    async create(user) {
        return await this.prisma.user.create({
            data: user,
        });
    }

    async update(id, data) {
        return await this.prisma.user.update({
            where: {
                id: id,
            },
            data: data,
        });
    }

    async delete(id) {
        return await this.prisma.user.delete({
            where: {
                id: id,
            },
        });
    }

    async deleteAll() {
        return await this.prisma.user.deleteMany();
    }

    async reset() {
        // Vide la table et remet le compteur d'id a 1.
        // CASCADE vide aussi "Subject" (cle etrangere) et remet son compteur a 1.
        return await this.prisma.$executeRawUnsafe('TRUNCATE TABLE "User" RESTART IDENTITY CASCADE;');
    }

}