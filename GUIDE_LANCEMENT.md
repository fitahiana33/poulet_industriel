# 🚀 Guide de Lancement du Projet — Élevage Poulet (Akoho)

## Prérequis

Avant de commencer, assurez-vous d'avoir installé :

- **Node.js** (version 18 ou supérieure) → [https://nodejs.org](https://nodejs.org)
- **Microsoft SQL Server** (2019 ou supérieur) → installé et en cours d'exécution
- **SQL Server Management Studio (SSMS)** → pour exécuter le script SQL
- **Angular CLI** → installé globalement :
  ```
  npm install -g @angular/cli
  ```

---

## Étape 1 : Création de la Base de Données

### 1.1 — Ouvrir SSMS

Lancez **SQL Server Management Studio** et connectez-vous à votre instance SQL Server (par défaut : `localhost` avec l'utilisateur `sa`).

### 1.2 — Exécuter le script SQL

1. Ouvrez le fichier `database/init.sql`
2. Dans SSMS, cliquez sur **Fichier → Ouvrir → Fichier...** et sélectionnez `database/init.sql`
3. Cliquez sur **Exécuter** (ou appuyez sur `F5`)

Le script va :
- Créer la base de données `ElevagePoulet`
- Créer toutes les tables nécessaires (`Race`, `RaceCroissance`, `Lot`, `MortAkoho`, `Oeuf`, `Eclosion`, `VentePoulet`, `VenteOeuf`)
- Insérer des données de démonstration (race "R1 - Hollandaise" avec 21 semaines de croissance)

### 1.3 — Vérifier la création

Dans SSMS, exécutez :
```sql
USE ElevagePoulet;
SELECT * FROM Race;
SELECT * FROM RaceCroissance;
```

Vous devriez voir la race R1 et ses 21 lignes de croissance.

---

## Étape 2 : Configuration du Backend

### 2.1 — Configurer la connexion SQL Server

Ouvrez le fichier `backendNode/db.js` et modifiez le mot de passe :

```javascript
const config = {
    user: 'sa',                    // ← Votre nom d'utilisateur SQL Server
    password: 'your_password',     // ← Votre mot de passe SQL Server
    server: 'localhost',
    database: 'ElevagePoulet',
    options: {
        encrypt: false,
        trustServerCertificate: true
    }
};
```

> ⚠️ **Important** : Remplacez `'your_password'` par le vrai mot de passe de votre utilisateur `sa`.
>
> Pour activer l'utilisateur `sa` : ouvrez SSMS → clic droit sur le serveur → Propriétés → Sécurité → choisir "SQL Server and Windows Authentication mode". Puis : Sécurité → Connexions → clic droit sur `sa` → Propriétés → définir un mot de passe + décocher "Connexion désactivée".

### 2.2 — Vérifier que SQL Server accepte les connexions TCP/IP

1. Ouvrez **SQL Server Configuration Manager**
2. Allez dans **SQL Server Network Configuration → Protocols for MSSQLSERVER**
3. Vérifiez que **TCP/IP** est activé (`Enabled`)
4. Si vous l'avez modifié, redémarrez le service SQL Server

### 2.3 — Installer les dépendances

Ouvrez un terminal dans le dossier du projet :

```bash
cd backendNode
npm install
```

### 2.4 — Lancer le serveur backend

```bash
npm start
```

Vous devriez voir :
```
Serveur démarré sur http://localhost:3000
```

> Si une erreur de connexion SQL apparaît, vérifiez vos identifiants dans `db.js` et que SQL Server est bien démarré.

---

## Étape 3 : Lancement du Frontend Angular

### 3.1 — Installer les dépendances

Ouvrez un **deuxième terminal** :

```bash
cd frontendAngular
npm install
```

### 3.2 — Lancer le serveur de développement

```bash
ng serve
```

ou

```bash
npm start
```

Vous devriez voir :
```
** Angular Live Development Server is listening on localhost:4200 **
```

### 3.3 — Ouvrir l'application

Ouvrez votre navigateur à l'adresse :

👉 **http://localhost:4200**

---

## Résumé des commandes

| Étape | Commande | Dossier |
|-------|----------|---------|
| Installer backend | `npm install` | `backendNode/` |
| Lancer backend | `npm start` | `backendNode/` |
| Installer frontend | `npm install` | `frontendAngular/` |
| Lancer frontend | `npm start` | `frontendAngular/` |

> **Note** : Les deux serveurs (backend et frontend) doivent tourner en même temps dans deux terminaux séparés.

---

## Structure du projet

```
akoho/
├── database/
│   └── init.sql              ← Script SQL (création base + données démo)
├── backendNode/
│   ├── server.js              ← Point d'entrée du serveur Express
│   ├── db.js                  ← Configuration connexion SQL Server
│   ├── package.json
│   └── routes/
│       ├── race.routes.js     ← API : gestion des races + croissance
│       ├── lot.routes.js      ← API : gestion des lots
│       ├── mort.routes.js     ← API : mortalités
│       ├── oeuf.routes.js     ← API : production d'œufs
│       ├── eclosion.routes.js ← API : éclosions + création auto de lots
│       ├── vente.routes.js    ← API : ventes poulets + œufs
│       └── suivi.routes.js    ← API : calculs suivi et bénéfice
└── frontendAngular/
    ├── src/app/
    │   ├── models/models.ts         ← Interfaces TypeScript
    │   ├── services/                ← Services HTTP (un par entité)
    │   ├── components/layout/       ← Sidebar + mise en page
    │   └── pages/
    │       ├── dashboard/           ← Tableau de bord global
    │       ├── races/               ← CRUD races + croissance
    │       ├── lots/                ← CRUD lots
    │       ├── mortalites/          ← Enregistrement mortalités
    │       ├── oeufs/               ← Gestion des œufs
    │       ├── eclosions/           ← Gestion des éclosions
    │       ├── ventes/              ← Ventes poulets + œufs
    │       └── suivi/               ← Suivi détaillé par date
    └── package.json
```

---

## Ports utilisés

| Service | Port | URL |
|---------|------|-----|
| Backend API | 3000 | http://localhost:3000/api/ |
| Frontend Angular | 4200 | http://localhost:4200 |

---

## En cas de problème

| Problème | Solution |
|----------|----------|
| `ConnectionError: Failed to connect` | Vérifiez que SQL Server est démarré et que TCP/IP est activé |
| `Login failed for user 'sa'` | Vérifiez le mot de passe dans `backendNode/db.js` |
| `EADDRINUSE: port 3000` | Un autre processus utilise le port 3000, fermez-le ou changez le port dans `server.js` |
| `ng: command not found` | Installez Angular CLI : `npm install -g @angular/cli` |
| Erreurs CORS | Le backend inclut déjà le middleware `cors`, vérifiez qu'il est bien lancé |
