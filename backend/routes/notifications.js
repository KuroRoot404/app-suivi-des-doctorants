const express = require('express');
const NotificationController = require('../controllers/NotificationController');
const { verifyToken } = require('../middleware/auth');

const router = express.Router();

router.post('/', verifyToken, NotificationController.createNotification);
router.get('/:utilisateur_id', verifyToken, NotificationController.getNotificationsByUtilisateur);
router.put('/:id/read', verifyToken, NotificationController.markAsRead);
router.delete('/:id', verifyToken, NotificationController.deleteNotification);

module.exports = router;
