const express = require('express');
const UtilisateurController = require('../controllers/UtilisateurController');
const { verifyToken } = require('../middleware/auth');

const router = express.Router();

router.post('/login', UtilisateurController.login);
router.get('/', verifyToken, UtilisateurController.getAllUtilisateurs);
router.get('/:id', verifyToken, UtilisateurController.getUtilisateurById);
// Permettre l'inscription via POST sans token (utile pour initialisation).
// ATTENTION: en production, rétablir `verifyToken` pour sécuriser la création d'utilisateurs.
router.post('/', UtilisateurController.createUtilisateur);
router.put('/:id', verifyToken, UtilisateurController.updateUtilisateur);
router.delete('/:id', verifyToken, UtilisateurController.deleteUtilisateur);

module.exports = router;
