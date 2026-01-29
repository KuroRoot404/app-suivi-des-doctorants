const express = require('express');
const PointageController = require('../controllers/PointageController');
const { verifyToken } = require('../middleware/auth');

const router = express.Router();

router.post('/', verifyToken, PointageController.createPointage);
router.get('/utilisateur/:utilisateur_id', verifyToken, PointageController.getPointagesByUtilisateur);
router.get('/date/:date', verifyToken, PointageController.getPointagesByDate);
router.put('/:id', verifyToken, PointageController.updatePointage);

module.exports = router;
