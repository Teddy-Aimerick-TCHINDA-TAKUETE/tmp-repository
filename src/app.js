import { TeacherService } from "./services/TeacherService.js";
import { SubjectService } from "./services/SubjectService.js";
import { MessageService } from "./services/MessageService.js";
import { authRouter } from "./routes/authRoutes.js";
import { homeRouter } from "./routes/homeRoutes.js";
import { teacherRouter } from "./routes/teacherRoutes.js";
import { subjectRouter } from "./routes/subjectRoutes.js";
import { messageRouter } from "./routes/messageRoutes.js";
import { initTeacher, initSubjects, initMessages } from "./data/seed.js";
import express from "express";
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";
import { connectMongo } from "./database.js";
import cors from "cors";

console.log("***************Creation et initialisation***************");

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL, });
const prisma = new PrismaClient({ adapter });

await connectMongo();

const teacherservice = new TeacherService(prisma);
const subjectservice = new SubjectService(prisma);
const messageservice = new MessageService(prisma);

// await initTeacher(teacherservice);
// await initSubjects(subjectservice, teacherservice);
// await initMessages(messageservice);

console.log("La bd compte : ", await teacherservice.count(), " teacher(s).");
console.log("La bd compte : ", await subjectservice.count(), " subject(s).");
console.log("La bd compte : ", await messageservice.count(), " message(s).");

console.log("***************Creation du server express***************");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors());

app.use("", homeRouter());
app.use("/auth", authRouter(teacherservice));
app.use("/teachers", teacherRouter(teacherservice));
app.use("/subjects", subjectRouter(subjectservice, teacherservice));
app.use("/messages", messageRouter(messageservice));

app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});