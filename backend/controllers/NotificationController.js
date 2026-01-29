const pool = require('../config/database');

class NotificationController {
  static async createNotification(req, res) {
    try {
      const { utilisateur_id, type, message } = req.body;

      if (!utilisateur_id || !message) {
        return res.status(400).json({ message: 'Champs requis manquants' });
      }

      const connection = await pool.getConnection();
      const [result] = await connection.query(
        'INSERT INTO notifications (utilisateur_id, type, message) VALUES (?, ?, ?)',
        [utilisateur_id, type || null, message]
      );
      connection.release();

      res.status(201).json({
        message: 'Notification créée',
        id: result.insertId
      });
    } catch (error) {
      res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
  }

  static async getNotificationsByUtilisateur(req, res) {
    try {
      const { utilisateur_id } = req.params;
      const connection = await pool.getConnection();
      const [notifications] = await connection.query(
        'SELECT * FROM notifications WHERE utilisateur_id = ? ORDER BY date_envoi DESC',
        [utilisateur_id]
      );
      connection.release();

      res.json(notifications);
    } catch (error) {
      res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
  }

  static async markAsRead(req, res) {
    try {
      const { id } = req.params;
      const connection = await pool.getConnection();
      await connection.query(
        'UPDATE notifications SET lu = TRUE WHERE id = ?',
        [id]
      );
      connection.release();

      res.json({ message: 'Notification marquée comme lue' });
    } catch (error) {
      res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
  }

  static async deleteNotification(req, res) {
    try {
      const { id } = req.params;
      const connection = await pool.getConnection();
      await connection.query('DELETE FROM notifications WHERE id = ?', [id]);
      connection.release();

      res.json({ message: 'Notification supprimée' });
    } catch (error) {
      res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
  }
}

module.exports = NotificationController;
