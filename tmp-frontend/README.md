# TMP Frontend — Teacher Management Platform

Interface web de la **Teacher Management Platform (TMP)**, le projet fil rouge du module *Développement Full-Stack JavaScript Moderne*. Elle permettra de se connecter, puis de gérer les enseignants, les matières et les messages à travers l'[API du backend](../tmp-backend/README.md).

> **État actuel (séance 20)** : la page affiche l'en-tête, un enseignant d'exemple écrit dans le code et le pied de page. Les autres écrans et les appels à l'API restent à développer : voir [Avancement](#avancement).

---

## Sommaire

1. [Technologies](#technologies)
2. [Installation et lancement](#installation-et-lancement)
3. [Commandes](#commandes)
4. [Architecture](#architecture)
5. [Communication avec l'API](#communication-avec-lapi)
6. [Avancement](#avancement)

---

## Technologies

| Outil | Rôle |
| --- | --- |
| **React 19** | Construire l'interface à partir de composants |
| **Vite 8** | Serveur de développement et build de production |
| **JSX** | Écrire l'interface dans une syntaxe proche du HTML |
| **Oxlint** | Détecter les erreurs dans le code |

---

## Installation et lancement

Prérequis : **Node.js 20.19+ ou 22.12+** et npm.

```bash
cd tmp-frontend
npm install
npm run dev
```

L'application est disponible sur **http://localhost:5173**. La page se met à jour toute seule à chaque sauvegarde d'un fichier.

Le backend n'est pas encore nécessaire pour afficher la page. Il le deviendra avec les premiers appels à l'API : lancez-le alors dans un second terminal, en suivant le [README du backend](../tmp-backend/README.md).

---

## Commandes

| Commande | Effet |
| --- | --- |
| `npm run dev` | Lancer le serveur de développement |
| `npm run lint` | Vérifier le code avec Oxlint |
| `npm run build` | Générer la version de production dans `dist/` |
| `npm run preview` | Afficher localement la version générée par `npm run build` |

---

## Architecture

### Aujourd'hui

```text
tmp-frontend/
├── index.html           # page HTML unique, contient <div id="root">
├── public/              # fichiers servis tels quels (favicon, icônes)
├── src/
│   ├── main.jsx         # point d'entrée : affiche App dans #root
│   ├── App.jsx          # composant principal
│   ├── App.css          # styles du composant App
│   ├── index.css        # styles globaux
│   └── components/
│       ├── Header.jsx       # titre de l'application
│       ├── TeacherList.jsx  # section « Enseignants »
│       ├── TeacherCard.jsx  # un enseignant
│       └── Footer.jsx       # liens vers /status et /api
├── vite.config.js       # configuration de Vite
├── .oxlintrc.json       # règles d'Oxlint
└── package.json
```

Au chargement de la page :

```text
index.html  →  main.jsx  →  App.jsx  →  navigateur
```

Les composants s'emboîtent ainsi :

```text
App
├── Header
├── TeacherList
│   └── TeacherCard
└── Footer
```

### Structure cible

Le dossier `src/` sera complété progressivement (séance 20) :

| Dossier | Contenu prévu |
| --- | --- |
| `components/` | Éléments réutilisables (déjà créé), à compléter avec `Navigation` |
| `pages/` | Écrans de l'application, comme `Dashboard` |
| `services/` | Appels à l'API |
| `styles/` | Feuilles de style CSS |

---

## Communication avec l'API

Cette partie n'est pas encore développée. Elle résume ce que le frontend devra respecter :

- L'API répond sur `http://localhost:3000` et accepte les appels venant du navigateur (CORS activé).
- `POST /auth/login` renvoie un `token` valable 1 heure.
- Les routes `/teachers`, `/subjects` et `/messages` attendent ce token dans l'en-tête `Authorization`.

```js
const response = await fetch("http://localhost:3000/teachers", {
  headers: { Authorization: `Bearer ${token}` },
});
const teachers = await response.json();
```

| Réponse | Ce que l'interface devra faire |
| --- | --- |
| **401** | Token absent, invalide ou expiré : renvoyer vers la connexion |
| **403** | Action réservée à un `ADMIN` : afficher un message d'accès interdit |

Un `USER` peut seulement consulter les données. Un `ADMIN` peut aussi les créer, les modifier et les supprimer. Pour se déconnecter, le frontend supprime le token qu'il a conservé.

La liste complète des routes est dans le [README du backend](../tmp-backend/README.md#routes-de-lapi), ou sur `http://localhost:3000/api` quand il est lancé.

---

## Avancement

- [x] Projet React créé avec Vite
- [x] `Header` et `Footer`, titre « Teacher Management Platform »
- [x] `TeacherList` et `TeacherCard` avec un enseignant d'exemple
- [ ] `Navigation` et `Dashboard`
- [ ] Liste des enseignants chargée depuis l'API
- [ ] Connexion et déconnexion
- [ ] Création, modification et suppression pour les `ADMIN`
- [ ] Gestion des matières et des messages
