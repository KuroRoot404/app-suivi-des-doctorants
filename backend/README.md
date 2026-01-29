# Labo Suivi Backend

Backend Node.js/Express pour l'application de suivi des doctorants en laboratoire.

## Installation

```bash
npm install
```

## Configuration

Créer un fichier `.env` avec les variables d'environnement :

```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=labo_suivi
JWT_SECRET=your_secret_key_here
```

## Démarrage

### Mode développement
```bash
npm run dev
```

### Mode production
```bash
npm start
```

## Structure

- `server.js` - Fichier principal
- `config/` - Configuration de la base de données
- `controllers/` - Logique métier
- `routes/` - Routes API
- `middleware/` - Authentification et autres middlewares

## API Endpoints

### Authentification
- `POST /api/utilisateurs/login` - Connexion

### Utilisateurs
- `GET /api/utilisateurs` - Liste tous les utilisateurs
- `GET /api/utilisateurs/:id` - Récupère un utilisateur
- `POST /api/utilisateurs` - Crée un utilisateur
- `PUT /api/utilisateurs/:id` - Met à jour un utilisateur
- `DELETE /api/utilisateurs/:id` - Supprime un utilisateur

### Pointages
- `POST /api/pointages` - Crée un pointage
- `GET /api/pointages/utilisateur/:utilisateur_id` - Pointages d'un utilisateur
- `GET /api/pointages/date/:date` - Pointages d'une date
- `PUT /api/pointages/:id` - Met à jour un pointage

### Rapports
- `POST /api/rapports` - Crée un rapport
- `GET /api/rapports/utilisateur/:utilisateur_id` - Rapports d'un utilisateur
- `GET /api/rapports/:id` - Récupère un rapport
- `PUT /api/rapports/:id` - Met à jour un rapport
- `DELETE /api/rapports/:id` - Supprime un rapport

### Tâches
- `POST /api/taches/list` - Crée une liste de tâches
- `POST /api/taches` - Crée une tâche
- `GET /api/taches/:todo_id` - Récupère les tâches d'une liste
- `PUT /api/taches/:id` - Met à jour une tâche
- `DELETE /api/taches/:id` - Supprime une tâche

### Notifications
- `POST /api/notifications` - Crée une notification
- `GET /api/notifications/:utilisateur_id` - Notifications d'un utilisateur
- `PUT /api/notifications/:id/read` - Marque comme lue
- `DELETE /api/notifications/:id` - Supprime une notification
