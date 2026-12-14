# TMP Backend — Teacher Management Platform

API REST de la **Teacher Management Platform (TMP)**, le projet fil rouge du module *Développement Full-Stack JavaScript Moderne*.

TMP centralise les informations d'une équipe pédagogique (enseignants, matières, messages internes) pour remplacer les fichiers Excel, e-mails et documents éparpillés.

L'API Express est connectée à une base PostgreSQL via Prisma et organisée en couches Routes → Services → Repositories (séances 1 à 14). Le passage à **MongoDB avec Mongoose** est en cours (séances 16-17) : la connexion et les schémas sont en place, mais les repositories utilisent encore Prisma. Une première version des routes d'**authentification** est aussi présente, en attendant JWT (séances 18-19).

---

## Sommaire

1. [Technologies](#technologies)
2. [Installation](#installation)
3. [Lancement](#lancement)
4. [Architecture](#architecture)
5. [Modèle de données](#modèle-de-données)
6. [Routes de l'API](#routes-de-lapi)
7. [Tester l'API](#tester-lapi)
8. [Parcours des séances](#parcours-des-séances)

---

## Technologies

| Outil | Rôle |
| --- | --- |
| **Node.js** (modules ES) | Exécution du JavaScript côté serveur |
| **npm** | Gestion des dépendances et des scripts |
| **Express 5** | Serveur HTTP et routage |
| **PostgreSQL** | Base de données relationnelle |
| **Prisma 7** (`@prisma/client` + `@prisma/adapter-pg`) | ORM : schéma, migrations, requêtes |
| **MongoDB** | Base de données NoSQL orientée documents (séance 16) |
| **Mongoose 9** | ODM : schémas et modèles MongoDB (séance 17) |
| **cors** | Autorise les appels depuis un frontend (navigateur) |
| **dotenv** | Chargement des variables d'environnement |
| **Postman** / `curl` | Tests manuels de l'API |

---

## Installation

### Prérequis

- Node.js et npm (`node -v`, `npm -v`)
- Un serveur PostgreSQL démarré (port 5432 par défaut)
- Un serveur MongoDB démarré (port 27017 par défaut) : l'application ne démarre pas sans lui

### Étapes

```bash
# 1. Installer les dépendances
npm install

# 2. Créer le fichier .env à partir du modèle
#    puis adapter DATABASE_URL (PostgreSQL) et MONGODB_URL (MongoDB)
cp .env.example .env

# 3. Appliquer les migrations (crée les tables)
npx prisma migrate dev

# 4. Générer le client Prisma
npx prisma generate
```

> Le fichier `.env` contient des identifiants : il ne doit pas être versionné.

---

## Lancement

```bash
npm start
```

Le script lance `node --watch src/app.js` : le serveur redémarre automatiquement à chaque modification d'un fichier.

Le serveur écoute sur **http://localhost:3000**.

```bash
curl http://localhost:3000
# Bienvenue sur TMP API
```

### Données de démonstration

Au démarrage, `src/app.js` vide la base puis la remplit avec les données de `src/data/seed.js` :

| Fonction | Contenu |
| --- | --- |
| `initTeacher(teacherservice)` | 15 enseignants |
| `initSubjects(subjectservice, teacherservice)` | 12 matières, chacune rattachée à un enseignant par son email |
| `initMessages(messageservice)` | 8 messages |

Avec `npm start` (`node --watch`), cette réinitialisation a lieu **à chaque sauvegarde d'un fichier**. Pour garder les données entre deux redémarrages, commentez les trois appels dans `src/app.js` et utilisez plutôt les routes `/teachers/init`, `/subjects/init` et `/messages/init`.

> L'ordre compte : `initTeacher` vide aussi les matières (suppression en cascade) et `initSubjects` a besoin des enseignants. Lancez toujours les enseignants en premier.

> Les `id` ne sont jamais fixés par le code : PostgreSQL les attribue (`autoincrement`). Forcer un id ne fait pas avancer le compteur de la base, et les créations suivantes échoueraient sur un id déjà pris.
>
> Chaque init commence par `reset()`, qui exécute `TRUNCATE TABLE ... RESTART IDENTITY` : la table est vidée **et son compteur repart à 1**. Après un init, les ids sont donc toujours 1 à 15 (teachers), 1 à 12 (subjects) et 1 à 8 (messages). Les routes `/clear` utilisent `deleteMany()` : elles vident la table sans remettre le compteur à zéro.

> **Port 3000 déjà utilisé ?** D'autres programmes peuvent occuper ce port (par exemple l'extension VS Code *IBM Db2 for z/OS*, qui y lance un serveur Java). Les requêtes restent alors bloquées. Pour savoir qui l'utilise : `Get-NetTCPConnection -LocalPort 3000` (PowerShell) ou `netstat -ano | findstr :3000`. Sinon, changez `PORT` dans `src/app.js`.

### Outils Prisma utiles

```bash
npx prisma studio              # interface web pour consulter / éditer la base
npx prisma migrate dev --name x  # nouvelle migration après modification du schéma
```

---

## Architecture

```text
tmp-backend/
├── prisma/
│   ├── schema.prisma          # modèles Teacher, Subject, Message
│   └── migrations/            # historique des migrations SQL
├── prisma.config.ts           # configuration Prisma (schéma, migrations, DATABASE_URL)
├── src/
│   ├── app.js                 # point d'entrée : Prisma, MongoDB, services, Express, routes
│   ├── database.js            # connexion unique à MongoDB (connectMongo)
│   ├── models/                # classes métier + schémas Mongoose (Teacher, Subject, Message)
│   ├── routes/                # routeurs Express par ressource
│   ├── services/              # logique métier et règles de validation
│   ├── repositories/          # accès à la base via Prisma
│   └── data/
│       ├── seed.js            # données de démonstration (initTeacher, initSubjects, initMessages)
│       └── *.json             # fichiers d'import / export
├── cours/                     # supports des séances
├── .env                       # DATABASE_URL et MONGODB_URL (non versionné)
├── .env.example               # modèle du .env, sans vrais identifiants
└── package.json
```

### Flux d'une requête

```text
Client (curl / Postman)
   ↓  HTTP
Routes        → lit la requête (params, query, body), renvoie la réponse JSON + code HTTP
   ↓
Services      → règles métier (existence, unicité de l'email ou du code, erreurs)
   ↓
Repositories  → requêtes Prisma (findMany, findUnique, create, update, delete, deleteMany)
   ↓
Prisma Client
   ↓
PostgreSQL
```

Chaque couche a une seule responsabilité (séance 5) : les routes ne parlent jamais directement à Prisma, et les repositories ne contiennent pas de règles métier (séance 14, *Repository Pattern*).

### Rôle des fichiers

| Couche | Fichiers | Responsabilité |
| --- | --- | --- |
| Modèles | `Teacher.js`, `Subject.js`, `Message.js` | Représenter les objets métier (classes) et décrire les documents MongoDB (schémas Mongoose, export par défaut) |
| Connexion | `database.js` | Ouvrir la connexion MongoDB une seule fois au démarrage |
| Routes | `homeRoutes.js`, `authRoutes.js`, `teacherRoutes.js`, `subjectRoutes.js`, `messageRoutes.js` | Exposer les endpoints HTTP |
| Services | `TeacherService.js`, `SubjectService.js`, `MessageService.js` | Valider, orchestrer, importer / exporter en JSON |
| Repositories | `TeacherRepository.js`, `SubjectRepository.js`, `MessageRepository.js` | Accès à la base |
| Données | `data/seed.js` | Remplir la base avec les données de démonstration |
| Historique | `TeacherManager.js`, `app_old.js`, `config.js` | Version « en mémoire » des séances 1 à 8, conservée pour référence |

---

## Modèle de données

```text
Teacher 1 ──────< N Subject          Message (indépendant)
```

| Teacher | Subject | Message |
| --- | --- | --- |
| `id` Int (PK, auto) | `id` Int (PK, auto) | `id` Int (PK, auto) |
| `nom` String | `code` String **unique** | `title` String |
| `prenom` String | `title` String | `content` String |
| `email` String **unique** | `hours` Int | `createdAt` DateTime |
| `bureau` String | `description` String | `updatedAt` DateTime |
| `subjects` Subject[] | `teacherId` Int (FK → Teacher) | |
| `createdAt`, `updatedAt` | `createdAt`, `updatedAt` | |

- Un enseignant peut avoir plusieurs matières ; une matière appartient à un seul enseignant (relation **un à plusieurs**, séance 13).
- `onDelete: Cascade` : supprimer un enseignant supprime ses matières.
- Les contraintes `@unique` empêchent les doublons d'email et de code matière.

### Version MongoDB (Mongoose)

Chaque fichier de `src/models/` exporte aussi un modèle Mongoose (`export default`). Ces modèles ne sont pas encore utilisés par les repositories.

| Teacher | Subject | Message |
| --- | --- | --- |
| `_id` ObjectId (auto) | `_id` ObjectId (auto) | `_id` ObjectId (auto) |
| `nom` String | `code` String **requis, unique** | `title` String **requis** |
| `prenom` String | `title` String | `content` String |
| `email` String **requis, unique** | `hours` Number | |
| `bureau` String | `description` String | |
| | `teacher` ObjectId (`ref: "Teacher"`) | |

- `{ timestamps: true }` ajoute et met à jour `createdAt` et `updatedAt` automatiquement.
- Dans MongoDB, la matière référence son enseignant par son `_id` (un `ObjectId`), et non par un entier comme avec PostgreSQL.
- La connexion est ouverte une seule fois, dans `src/database.js`, avec l'URL de `MONGODB_URL`. Les modèles n'ouvrent pas de connexion eux-mêmes.

---

## Routes de l'API

### Accueil

| Méthode | Route | Description |
| --- | --- | --- |
| GET | `/` | Message de bienvenue |
| GET | `/about` | Page « About » |
| GET | `/status` | `{ "status": "OK" }` |
| GET | `/api` | Liste de toutes les routes de l'API, regroupées par ressource |

### Authentification — `/auth` (version provisoire)

Première ébauche, en attendant l'authentification JWT des séances 18-19. Les identifiants sont écrits en dur (`admin@tmp.fr` / `secret`) et aucune ressource n'est encore protégée.

| Méthode | Route | Description |
| --- | --- | --- |
| POST | `/auth/login` | Connexion. **400** si `email` ou `password` manque, **401** si les identifiants sont invalides |
| POST | `/auth/logout` | Déconnexion |
| POST | `/auth/register` | Inscription : ébauche, pas encore fonctionnelle |

```json
{ "email": "admin@tmp.fr", "password": "secret" }
```

### Teachers — `/teachers`

| Méthode | Route | Description |
| --- | --- | --- |
| GET | `/teachers` | Liste des enseignants |
| GET | `/teachers?bureau=B105` | Filtre par bureau |
| GET | `/teachers?sort=1` | Liste triée par nom |
| GET | `/teachers/:id` | Un enseignant par id |
| POST | `/teachers` | Créer un enseignant (refusé si l'email existe déjà) |
| PUT | `/teachers/:id` | Modifier un enseignant |
| DELETE | `/teachers/:id` | Supprimer un enseignant (et ses matières) |
| GET | `/teachers/init` | Vider puis insérer les 15 enseignants de démonstration (supprime aussi les matières) |
| GET | `/teachers/clear` | Vider la table |
| GET | `/teachers/export` | Exporter la table dans `src/data/teachers.json` |

Exemple de corps pour `POST /teachers` (le champ `subjects` est facultatif) :

```json
{
  "nom": "Dupont",
  "prenom": "Jean",
  "email": "jean@tmp.fr",
  "bureau": "B105",
  "subjects": [
    { "code": "JS101", "title": "JavaScript", "hours": 30, "description": "Bases du langage" }
  ]
}
```

### Subjects — `/subjects`

| Méthode | Route | Description |
| --- | --- | --- |
| GET | `/subjects` | Liste des matières (`?sort=1` pour trier) |
| GET | `/subjects/:id` | Une matière par id |
| POST | `/subjects` | Créer une matière (refusé si le code existe déjà) |
| PUT | `/subjects/:id` | Modifier une matière |
| DELETE | `/subjects/:id` | Supprimer une matière |
| GET | `/subjects/init` | Vider puis insérer les 12 matières de démonstration (enseignants requis) |
| GET | `/subjects/clear` | Vider la table |
| GET | `/subjects/export` | Exporter dans `src/data/subjects.json` |

```json
{ "code": "NODE201", "title": "Node.js", "hours": 24, "description": "Backend JS", "teacherId": 1 }
```

### Messages — `/messages`

| Méthode | Route | Description |
| --- | --- | --- |
| GET | `/messages` | Liste des messages (`?sort=1` pour trier) |
| GET | `/messages/:id` | Un message par id |
| POST | `/messages` | Publier un message |
| PUT | `/messages/:id` | Modifier un message |
| DELETE | `/messages/:id` | Supprimer un message |
| GET | `/messages/init` | Vider puis insérer les 8 messages de démonstration |
| GET | `/messages/clear` | Vider la table |
| GET | `/messages/export` | Exporter dans `src/data/messages.json` |

```json
{ "title": "Réunion pédagogique", "content": "Lundi 9h en salle B105." }
```

### Codes HTTP (séance 11)

| Code | Signification |
| --- | --- |
| 200 | Succès |
| 201 | Ressource créée |
| 204 | Suppression réalisée |
| 400 | Requête invalide |
| 401 | Non autorisé (identifiants invalides) |
| 404 | Ressource introuvable |
| 500 | Erreur serveur |

Les erreurs sont renvoyées au format `{ "error": "message" }` et toutes les routes asynchrones sont protégées par `try/catch` (séances 8 et 14).

---

## Tester l'API

### Avec curl

```bash
curl http://localhost:3000/teachers
curl http://localhost:3000/teachers/1
curl "http://localhost:3000/teachers?bureau=B105"

curl -X POST http://localhost:3000/teachers \
  -H "Content-Type: application/json" \
  -d '{"nom":"Test","prenom":"Alice","email":"alice@tmp.fr","bureau":"B101"}'

curl -X PUT http://localhost:3000/teachers/1 \
  -H "Content-Type: application/json" \
  -d '{"bureau":"B999"}'

curl -X DELETE http://localhost:3000/teachers/1

curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@tmp.fr","password":"secret"}'
```

### Avec Postman

1. Créer une collection **TMP API**.
2. Ajouter une requête par route (GET, POST, PUT, DELETE).
3. Pour POST / PUT : onglet *Body* → *raw* → *JSON*.
4. Vérifier le code HTTP et le JSON renvoyé.

---

## Parcours des séances

| Séance | Thème | Ce qui a été ajouté au projet |
| --- | --- | --- |
| 1 | JavaScript moderne et CRUD | Données enseignants en mémoire, opérations CRUD de base |
| 2 | Classes, objets, modules | Classe `Teacher`, classe `TeacherManager`, `import` / `export` |
| 3 | Tableaux et fonctions fléchées | `find`, `filter`, `map`, `reduce` : `findByOffice`, `findByLastName`, `getAllNames`, `count` |
| 4 | Destructuration, spread, rest, `?.`, `??` | `cloneTeacher`, `duplicateTeacher`, `sanitizeTeacher`, `mergeTeacherData` |
| 5 | Architecture et code propre | Séparation modèles / services / application, gestion des erreurs, **Teacher Manager v1** |
| 6 | Asynchronisme, call stack, event loop | Simulation d'une base de données avec délai |
| 7 | Promises | `then` / `catch` / `finally`, simulation d'API TMP |
| 8 | Async / await | Réécriture en `async` / `await` + `try/catch`, import / export JSON (`fs/promises`) |
| 9 | Node.js et npm | Projet `tmp-backend`, `package.json`, `"type": "module"`, scripts npm |
| 10 | Express | Premier serveur, routes, paramètres d'URL et de requête, réponses JSON |
| 11 | REST et Postman | CRUD complet `/teachers` avec GET, POST, PUT, DELETE et codes HTTP |
| 12 | Bases relationnelles et Prisma | PostgreSQL, `schema.prisma`, modèle `Teacher`, première migration |
| 13 | Relations et migrations | Modèles `Subject` (relation 1-N) et `Message`, contraintes `@unique`, Prisma Studio |
| 14 | CRUD Prisma et Repository Pattern | Repositories, services branchés sur Prisma, routeurs Express connectés à la base |
| 16 | MongoDB et NoSQL | Installation de MongoDB, base `tmp`, collections et documents |
| 17 | Mongoose | Connexion centralisée (`database.js`), schémas `Teacher` / `Subject` / `Message` avec validations — *en cours : branchement des repositories* |

### Suite du module

| Séances | Thème |
| --- | --- |
| 18 – 19 | Authentification JWT |
| 20 – 23 | Frontend React |

