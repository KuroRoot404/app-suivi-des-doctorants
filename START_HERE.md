# Démarrage du projet - Instructions

## 1. Backend

### Préliminaires
- Créer la base de données MySQL avec le fichier `database.sql`
- Installer les dépendances:
```bash
cd backend
npm install
```

### Démarrage
```bash
npm run dev
```
Le serveur démarre sur `http://localhost:5000`

**Identifiants de test:**
- Email: `admin@test.com`
- Mot de passe: `admin123`

---

## 2. Frontend

### Installation
```bash
cd frontend
npm install
```

### Démarrage
```bash
npm start
```
L'application se lance sur `http://localhost:3000`

Connectez-vous avec les identifiants de test ci-dessus.

---

## Fonctionnalités intégrées

✅ **Authentification JWT** - Login/Logout
✅ **Gestion des utilisateurs** - Admin peut créer/voir/modifier
✅ **Pointages** - API prête pour enregistrer arrivée/départ
✅ **Rapports** - API prête pour créer/consulter
✅ **Tâches** - API prête pour gérer les tâches
✅ **Notifications** - API prête

---

## Notes importantes

- Les mots de passe sont hashés avec bcryptjs
- JWT expiration: 24h
- CORS activé sur le backend
- Tous les endpoints (sauf login) nécessitent le token JWT

Prêt à l'emploi! 🚀
