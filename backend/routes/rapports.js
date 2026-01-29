const express = require('express');
const RapportController = require('../controllers/RapportController');
const { verifyToken } = require('../middleware/auth');

const router = express.Router();

router.post('/', verifyToken, RapportController.createRapport);
router.get('/utilisateur/:utilisateur_id', verifyToken, RapportController.getRapportsByUtilisateur);
router.get('/:id', verifyToken, RapportController.getRapportById);
router.put('/:id', verifyToken, RapportController.updateRapport);
router.delete('/:id', verifyToken, RapportController.deleteRapport);

module.exports = router;
