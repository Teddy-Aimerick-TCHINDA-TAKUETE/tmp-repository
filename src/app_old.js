import { Teacher } from "./models/Teacher.js";
import { TeacherManager } from "./services/TeacherManager.js";

    function init(manager){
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

        manager.create(teacher1);
        manager.create(teacher2);
        manager.create(teacher3);
        manager.create(teacher4);
        manager.create(teacher5);
        manager.create(teacher6);
        manager.create(teacher7);
        manager.create(teacher8);
        manager.create(teacher9);
        manager.create(teacher10);
        manager.create(teacher11);
        manager.create(teacher12);
        manager.create(teacher13);
        manager.create(teacher14);
        manager.create(teacher15);
    }

    async function reset(manager) {
        manager.clear();
        if(await manager.fichierExiste()){
            console.log("Teachers charger depuis le fichier JSON.");
            await manager.importData();
        } else {
            console.log("Teachers charger avec la fonction init.");
            init(manager);
        }
    }

const manager = new TeacherManager();

console.log("***************Creation***************");

await reset(manager);
console.log("Le tableau compte : ",manager.count(), " element(s).");

console.log("***************Find By Id***************");

const teacher = manager.findById(4);
if(teacher){
    console.log("Le teacher trouver est : ", teacher);
}

console.log("***************Update***************");

const idNew = 2;
const newTeacher = new Teacher(idNew, "Thomas", "Julie", "julie@tmp.fr", "B205");

manager.update(idNew, newTeacher);
const teacherNew = manager.findById(idNew);
if(teacherNew){
    console.log("Le teacher trouver est : ", teacherNew);
}

console.log("***************Find By Office***************");

const teacherOffice = manager.findByOffice("B1005");
if(teacherOffice){
    console.log("Le teacher trouver est : ", teacherOffice);
}

console.log("***************Find By Nom***************");

const teacherNom = manager.findByLastName("Thomas");
if(teacherNom){
    console.log("Le teacher trouver est : ", teacherNom);
}

console.log("***************Delete***************");

manager.delete(15);
const teacherDelete = manager.findById(15);
if(teacherDelete){
    console.log("Le teacher trouver est : ", teacherDelete);
}

console.log("***************Final***************");

manager.displayStatistics()
await manager.exportData();
manager.clear();
manager.findAll();

/*
app.get("/", (req, res) => {
    res.send("Bienvenue sur TMP API");
});

app.get("/teachers", async (req, res) => {
    try {
        const bureau = req.query.bureau;
        const teachers = await teacherservice.loadTeachers();
        if (bureau) {
            res.json(teachers.filter((teacher) => teacher.bureau === bureau));
        } else {
            res.json(teachers);
        }
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ error: error.message });
    }
    // res.send("Liste des teachers.");
});

app.get("/teachers/:id", async (req, res) => {
    try {
        const id = req.params.id.replace(/^:/, "");
        const teacher = await teacherservice.loadTeacherById(Number.parseInt(id, 10));
        res.json(teacher);
    } catch (error) {
        console.error(error.message);
        res.status(500).json({ error: error.message });
    }

    // res.send(`Teacher ${id}.`);
});

app.get("/subjects", (req, res) => {
    res.send("Liste des subjects");
});

app.get("/messages", (req, res) => {
    res.send("Liste des messages");
});

app.get("/about", (req, res) => {
    res.send("About");
});

app.get("/status", (req, res) => {
    res.json({
        "status": "OK"
    });
});

app.get("/api", (req, res) => {
    res.json({
        "/": "Route Home",
        "/teachers" : "Liste des teachers.",
        "/teachers/:id" : "Teacher d'id ':id'.",
        "/subjects" : "Liste des subjects.",
        "/messages" : "Liste des messages.",
        "/about" : "About.",
        "/status" : "Status de la connexion."
    });
});*/

// teacherservice.loadTeachers()
//     .then((teachers) => {
//         console.table(teachers);
//     }).catch((error) => {
//         console.error(error.message);
//     });

// teacherservice.loadTeacherById(1)
//     .then((teacher) => {
//         console.table(teacher);
//     }).catch((error) => {
//         console.error(error.message);
//     });

// teacherservice.loadStatistics()
//     .then((displayStatistics) => {
//         displayStatistics;
//     }).catch((error) => {
//         console.error(error.message);
//     });

// teacherservice.loadSubjects()
//     .then((response) => {
//         console.log(response);
//     }).catch((error) => {
//         console.error(error.message);
//     });

// teacherservice.loadMessages()
//     .then((response) => {
//         console.log(response);
//     }).catch((error) => {
//         console.error(error.message);
//     });

/* Utilisation se async et await 

console.log("***************Load Teacher***************");

try {
    const teachers = await teacherservice.loadTeachers();
    console.table(teachers);
} catch (error) {
    console.error(error.message);
}

console.log("***************Load Teacher By Id***************");

try {
    const teacher = await teacherservice.loadTeacherById(1);
    console.table(teacher);
} catch (error) {
    console.error(error.message);
}

console.log("***************Load Statistics***************");

try {
    await teacherservice.loadStatistics();
} catch (error) {
    console.error(error.message);
}

console.log("***************Load Subjects***************");

try {
    const subjects = await teacherservice.loadSubjects();
    console.log(subjects);
} catch (error) {
    console.error(error.message);
}

console.log("***************Load Messages***************");

try {
    const messages = await teacherservice.loadMessages();
    console.log(messages);
} catch (error) {
    console.error(error.message);
}

console.log("***************Final***************");

setTimeout(async () => {
    await teacherservice.exportData();
    teacherservice.clear();
}, 5000);
*/