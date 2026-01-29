const pool = require('../config/database');

class RapportController {
  static async createRapport(req, res) {
    try {
      const { utilisateur_id, date_rapport, contenu } = req.body;

      if (!utilisateur_id || !date_rapport) {
        return res.status(400).json({ message: 'Champs requis manquants' });
      }

      const connection = await pool.getConnection();
      const [result] = await connection.query(
        'INSERT INTO rapports (utilisateur_id, date_rapport, contenu) VALUES (?, ?, ?)',
        [utilisateur_id, date_rapport, contenu || null]
      );
      connection.release();

      res.status(201).json({
        message: 'Rapport créé avec succès',
        id: result.insertId
      });
    } catch (error) {
      res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
  }

  static async getRapportsByUtilisateur(req, res) {
    try {
      const { utilisateur_id } = req.params;
      const connection = await pool.getConnection();
      const [rapports] = await connection.query(
        'SELECT * FROM rapports WHERE utilisateur_id = ? ORDER BY date_rapport DESC',
        [utilisateur_id]
      );
      connection.release();

      res.json(rapports);
    } catch (error) {
      res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
  }

  static async getRapportById(req, res) {
    try {
      const { id } = req.params;
      const connection = await pool.getConnection();
      const [rapports] = await connection.query(
        'SELECT * FROM rapports WHERE id = ?',
        [id]
      );
      connection.release();

      if (rapports.length === 0) {
        return res.status(404).json({ message: 'Rapport non trouvé' });
      }

      res.json(rapports[0]);
    } catch (error) {
      res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
  }

  static async updateRapport(req, res) {
    try {
      const { id } = req.params;
      const { contenu } = req.body;

      const connection = await pool.getConnection();
      await connection.query(
        'UPDATE rapports SET contenu = ? WHERE id = ?',
        [contenu, id]
      );
      connection.release();

      res.json({ message: 'Rapport mis à jour' });
    } catch (error) {
      res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
  }

  static async deleteRapport(req, res) {
    try {
      const { id } = req.params;
      const connection = await pool.getConnection();
      await connection.query('DELETE FROM rapports WHERE id = ?', [id]);
      connection.release();

      res.json({ message: 'Rapport supprimé' });
    } catch (error) {
      res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
  }
}

module.exports = RapportController;
