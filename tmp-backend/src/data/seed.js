import { Teacher } from "../models/Teacher.js";
import { Subject } from "../models/Subject.js";
import { Message } from "../models/Message.js";
import { User } from "../models/User.js";

// Donnees de demonstration.
// Les id sont a null : c'est PostgreSQL (autoincrement) qui les attribue.
// Forcer un id ne fait pas avancer la sequence et casse les POST suivants.

// Comptes de demonstration : un ADMIN et un USER.
// Mots de passe en clair, comme la comparaison faite dans /auth/login : a hacher avant toute mise en ligne.
export async function initUsers(userservice) {

    await userservice.reset();

    const users = [
        new User(null, "Admin", "Super", "admin@tmp.fr", "admin", "ADMIN"),
        new User(null, "User", "Simple", "user@tmp.fr", "user", "USER"),
    ];

    for (const user of users) {
        await userservice.createUser(user);
    }
}

export async function initTeacher(teacherservice) {

    await teacherservice.reset();

    const teachers = [
        new Teacher(null, "Dupont", "Jean", "jean@tmp.fr", "B105"),
        new Teacher(null, "Martin", "Sophie", "sophie@tmp.fr", "B205"),
        new Teacher(null, "Bernard", "Lucas", "lucas@tmp.fr", "B305"),
        new Teacher(null, "Moreau", "Claire", "claire@tmp.fr", "B405"),
        new Teacher(null, "Leroy", "Thomas", "thomas@tmp.fr", "B505"),
        new Teacher(null, "Roux", "Marie", "marie@tmp.fr", "B605"),
        new Teacher(null, "David", "Nicolas", "nicolas@tmp.fr", "B705"),
        new Teacher(null, "Gauthier", "Emma", "emma@tmp.fr", "B805"),
        new Teacher(null, "Perez", "Antoine", "antoine@tmp.fr", "B905"),
        new Teacher(null, "Simon", "Laura", "laura@tmp.fr", "B1005"),
        new Teacher(null, "Michel", "Alexandre", "alexandre@tmp.fr", "B1105"),
        new Teacher(null, "Lemaire", "Camille", "camille@tmp.fr", "B1205"),
        new Teacher(null, "Fournier", "Kevin", "kevin@tmp.fr", "B1305"),
        new Teacher(null, "Girard", "Sarah", "sarah@tmp.fr", "B1405"),
        new Teacher(null, "Bonnet", "Maxime", "maxime@tmp.fr", "B1505"),
    ];

    for (const teacher of teachers) {
        await teacherservice.createTeacher(teacher);
    }
}

// Les teachers doivent exister avant : appeler initTeacher() d'abord.
// Chaque subject est rattache a son teacher par email (les id changent a chaque init).
export async function initSubjects(subjectservice, teacherservice) {

    await subjectservice.reset();

    const subjects = [
        { email: "jean@tmp.fr", code: "JS101", title: "JavaScript moderne", hours: 30, description: "Variables, objets, tableaux et CRUD." },
        { email: "jean@tmp.fr", code: "POO102", title: "Programmation orientee objet", hours: 20, description: "Classes, objets et modules." },
        { email: "sophie@tmp.fr", code: "ASY201", title: "Asynchronisme", hours: 24, description: "Promises, async/await et event loop." },
        { email: "lucas@tmp.fr", code: "NODE202", title: "Node.js et npm", hours: 18, description: "Projet Node, dependances et scripts." },
        { email: "lucas@tmp.fr", code: "EXP203", title: "Express.js", hours: 24, description: "Serveur HTTP, routes et JSON." },
        { email: "claire@tmp.fr", code: "API204", title: "API REST", hours: 20, description: "Methodes HTTP, codes de reponse et Postman." },
        { email: "thomas@tmp.fr", code: "SQL301", title: "Bases de donnees relationnelles", hours: 30, description: "Tables, cles primaires et etrangeres." },
        { email: "marie@tmp.fr", code: "PRI302", title: "Prisma ORM", hours: 24, description: "Schema, migrations et Prisma Client." },
        { email: "nicolas@tmp.fr", code: "MDB303", title: "MongoDB", hours: 20, description: "Bases NoSQL et documents." },
        { email: "emma@tmp.fr", code: "JWT401", title: "Authentification JWT", hours: 16, description: "Connexion et protection des ressources." },
        { email: "antoine@tmp.fr", code: "REA402", title: "React", hours: 40, description: "Composants, etat et appels API." },
        { email: "laura@tmp.fr", code: "UX403", title: "UX/UI Design", hours: 30, description: "Maquettes, ergonomie et accessibilite." },
    ];

    for (const { email, code, title, hours, description } of subjects) {
        const teacher = await teacherservice.loadTeacherByEmail(email);
        await subjectservice.createSubject(new Subject(null, code, title, hours, description, teacher.id));
    }
}

export async function initMessages(messageservice) {

    await messageservice.reset();

    const messages = [
        new Message(null, "Bienvenue", "Bienvenue sur la Teacher Management Platform."),
        new Message(null, "Reunion pedagogique", "Reunion de l'equipe lundi a 9h en salle B105."),
        new Message(null, "Planning", "Le planning du semestre est disponible."),
        new Message(null, "Examens", "L'examen intermediaire aura lieu a la seance 12."),
        new Message(null, "Salles", "La salle B305 est indisponible cette semaine."),
        new Message(null, "Rappel", "Pensez a saisir les notes avant vendredi."),
        new Message(null, "Maintenance", "Coupure du reseau samedi de 8h a 12h."),
        new Message(null, "Conseil de classe", "Le conseil de classe aura lieu jeudi a 17h."),
    ];

    for (const message of messages) {
        await messageservice.createMessage(message);
    }
}
