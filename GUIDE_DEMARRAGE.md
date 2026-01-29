# 🚀 DÉMARRAGE DU PROJET

## IMPORTANT - A FAIRE EN PREMIER

### 1️⃣ LANCER LE BACKEND (Terminal 1)

```bash
cd backend
npm install
npm run dev
```

✅ Vous devriez voir: `Serveur lancé sur le port 5000`

---

### 2️⃣ LANCER LE FRONTEND (Terminal 2)

```bash
cd frontend
npm install
npm start
```

✅ L'application s'ouvre automatiquement sur `http://localhost:3000`

---

## 🔓 COMPTES DE TEST

Cliquez sur un des 3 boutons de rôle, puis cliquez sur "Se connecter":

| Rôle | Email | Mot de passe |
|------|-------|-------------|
| **Doctorant** | sekou@test.com | admin123 |
| **Encadreur** | toure@test.com | admin123 |
| **Admin** | admin@test.com | admin123 |

---

## ⚠️ ERREUR "Erreur Serveur"?

**SOLUTION:** Vérifiez que le backend tourne:
- Ouvrez un terminal
- Allez dans le dossier `backend`
- Lancez: `npm run dev`

---

## 📱 PAGES DISPONIBLES

✅ **Page Admin** - Gérer les utilisateurs
✅ **Page Doctorant** - Voir les tâches et rapports
✅ **Page Encadreur** - Valider les tâches

---

## 🛑 SI ERREUR DE PORT DÉJÀ UTILISÉ

```bash
lsof -i :5000
kill -9 PID_NUMBER
npm run dev
```

Voilà! Tout devrait fonctionner! 🎉
