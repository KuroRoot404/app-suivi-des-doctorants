const pool = require('../config/database');

class PointageController {
  static async createPointage(req, res) {
    try {
      const { utilisateur_id, type, date_pointage, heure_pointage, latitude, longitude } = req.body;

      if (!utilisateur_id || !type || !date_pointage || !heure_pointage) {
        return res.status(400).json({ message: 'Champs requis manquants' });
      }

      const connection = await pool.getConnection();
      const [result] = await connection.query(
        'INSERT INTO pointages (utilisateur_id, type, date_pointage, heure_pointage, latitude, longitude) VALUES (?, ?, ?, ?, ?, ?)',
        [utilisateur_id, type, date_pointage, heure_pointage, latitude || null, longitude || null]
      );
      connection.release();

      res.status(201).json({
        message: 'Pointage créé avec succès',
        id: result.insertId
      });
    } catch (error) {
      res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
  }

  static async getPointagesByUtilisateur(req, res) {
    try {
      const { utilisateur_id } = req.params;
      const connection = await pool.getConnection();
      const [pointages] = await connection.query(
        'SELECT * FROM pointages WHERE utilisateur_id = ? ORDER BY date_pointage DESC',
        [utilisateur_id]
      );
      connection.release();

      res.json(pointages);
    } catch (error) {
      res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
  }

  static async getPointagesByDate(req, res) {
    try {
      const { date } = req.params;
      const connection = await pool.getConnection();
      const [pointages] = await connection.query(
        'SELECT p.*, u.nom, u.prenom FROM pointages p JOIN utilisateurs u ON p.utilisateur_id = u.id WHERE p.date_pointage = ?',
        [date]
      );
      connection.release();

      res.json(pointages);
    } catch (error) {
      res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
  }

  static async updatePointage(req, res) {
    try {
      const { id } = req.params;
      const { valide } = req.body;

      const connection = await pool.getConnection();
      await connection.query(
        'UPDATE pointages SET valide = ? WHERE id = ?',
        [valide, id]
      );
      connection.release();

      res.json({ message: 'Pointage mis à jour' });
    } catch (error) {
      res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
  }
}

module.exports = PointageController;
