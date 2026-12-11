import { Teacher } from "./models/Teacher.js";
import { Subject } from "./models/Subject.js";
import { Message } from "./models/Message.js";
import { TeacherService } from "./services/TeacherService.js";
import { SubjectService } from "./services/SubjectService.js";
import { MessageService } from "./services/MessageService.js";
import { homeRouter } from "./routes/homeRoutes.js";
import { teacherRouter } from "./routes/teacherRoutes.js";
import { subjectRouter } from "./routes/subjectRoutes.js";
import { messageRouter } from "./routes/messageRoutes.js";
import express from "express";
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

export async function init(service) {
    const teacher1 = new Teacher(1, "Dupont", "Jean", "jean@tmp.fr", "B105");
    const teacher2 = new Teacher(2, "Martin", "Sophie", "sophie@tmp.fr", "B205");
    const teacher3 = new Teacher(3, "Bernard", "Lucas", "lucas@tmp.fr", "B305");
    const teacher4 = new Teacher(4, "Moreau", "Claire", "claire@tmp.fr", "B405");
    const teacher5 = new Teacher(5, "Leroy", "Thomas", "thomas@tmp.fr", "B505");
    const teacher6 = new Teacher(6, "Roux", "Marie", "marie@tmp.fr", "B605");
    const teacher7 = new Teacher(7, "David", "Nicolas", "nicolas@tmp.fr", "B705");
    const teacher8 = new Teacher(8, "Gauthier", "Emma", "emma@tmp.fr", "B805");
    const teacher9 = new Teacher(9, "Perez", "Antoine", "antoine@tmp.fr", "B905");
    const teacher10 = new Teacher(10, "Simon", "Laura", "laura@tmp.fr", "B1005");
    const teacher11 = new Teacher(11, "Michel", "Alexandre", "alexandre@tmp.fr", "B1105");
    const teacher12 = new Teacher(12, "Lemaire", "Camille", "camille@tmp.fr", "B1205");
    const teacher13 = new Teacher(13, "Fournier", "Kevin", "kevin@tmp.fr", "B1305");
    const teacher14 = new Teacher(14, "Girard", "Sarah", "sarah@tmp.fr", "B1405");
    const teacher15 = new Teacher(15, "Bonnet", "Maxime", "maxime@tmp.fr", "B1505");

    await service.createTeacher(teacher1);
    await service.createTeacher(teacher2);
    await service.createTeacher(teacher3);
    await service.createTeacher(teacher4);
    await service.createTeacher(teacher5);
    await service.createTeacher(teacher6);
    await service.createTeacher(teacher7);
    await service.createTeacher(teacher8);
    await service.createTeacher(teacher9);
    await service.createTeacher(teacher10);
    await service.createTeacher(teacher11);
    await service.createTeacher(teacher12);
    await service.createTeacher(teacher13);
    await service.createTeacher(teacher14);
    await service.createTeacher(teacher15);
}

export async function reset(service) {
    service.clear();
    if (await service.fichierExiste()) {
        console.log("Teachers charger depuis le fichier JSON.");
        await service.importData();
    } else {
        console.log("Teachers charger avec la fonction init.");
        await init(service);
    }
}

console.log("***************Creation et initialisation***************");

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL, });
const prisma = new PrismaClient({ adapter });

const teacherservice = new TeacherService(prisma);
const subjectservice = new SubjectService(prisma);
const messageservice = new MessageService(prisma);

// await teacherservice.clear();
// await init(teacherservice);
console.log("Le tableau compte : ", await teacherservice.count(), " element(s).");

console.log("***************Creation du server express***************");

const app = express();
const PORT = 3000;

app.use(express.json());

app.use("", homeRouter());
app.use("/teachers", teacherRouter(teacherservice));
app.use("/subjects", subjectRouter(subjectservice));
app.use("/messages", messageRouter(messageservice));

app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});