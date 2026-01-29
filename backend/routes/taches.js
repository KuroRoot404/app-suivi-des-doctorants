const express = require('express');
const TacheController = require('../controllers/TacheController');
const { verifyToken } = require('../middleware/auth');

const router = express.Router();

router.post('/list', verifyToken, TacheController.createTacheList);
router.post('/', verifyToken, TacheController.createTache);
router.get('/:todo_id', verifyToken, TacheController.getTachesByList);
router.put('/:id', verifyToken, TacheController.updateTache);
router.delete('/:id', verifyToken, TacheController.deleteTache);

module.exports = router;
