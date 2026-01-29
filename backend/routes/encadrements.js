const express = require('express');
const EncadrementController = require('../controllers/EncadrementController');
const { verifyToken } = require('../middleware/auth');

const router = express.Router();

router.post('/', verifyToken, EncadrementController.assignDoctorant);
router.get('/encadreur/:encadreur_id', verifyToken, EncadrementController.getDoctorantsByEncadreur);
router.get('/doctorant/:doctorant_id', verifyToken, EncadrementController.getEncadreurByDoctorant);
router.delete('/:id', verifyToken, EncadrementController.removeDoctorant);

module.exports = router;
