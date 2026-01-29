const pool = require('../config/database');

class TacheController {
  static async createTacheList(req, res) {
    try {
      const { utilisateur_id, date_todo } = req.body;

      if (!utilisateur_id || !date_todo) {
        return res.status(400).json({ message: 'Champs requis manquants' });
      }

      const connection = await pool.getConnection();
      const [result] = await connection.query(
        'INSERT INTO todo_lists (utilisateur_id, date_todo) VALUES (?, ?)',
        [utilisateur_id, date_todo]
      );
      connection.release();

      res.status(201).json({
        message: 'Liste de tâches créée',
        id: result.insertId
      });
    } catch (error) {
      res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
  }

  static async createTache(req, res) {
    try {
      const { todo_id, description } = req.body;

      if (!todo_id || !description) {
        return res.status(400).json({ message: 'Champs requis manquants' });
      }

      const connection = await pool.getConnection();
      const [result] = await connection.query(
        'INSERT INTO taches (todo_id, description) VALUES (?, ?)',
        [todo_id, description]
      );
      connection.release();

      res.status(201).json({
        message: 'Tâche créée',
        id: result.insertId
      });
    } catch (error) {
      res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
  }

  static async getTachesByList(req, res) {
    try {
      const { todo_id } = req.params;
      const connection = await pool.getConnection();
      const [taches] = await connection.query(
        'SELECT * FROM taches WHERE todo_id = ?',
        [todo_id]
      );
      connection.release();

      res.json(taches);
    } catch (error) {
      res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
  }

  static async updateTache(req, res) {
    try {
      const { id } = req.params;
      const { terminee, description } = req.body;

      const connection = await pool.getConnection();
      await connection.query(
        'UPDATE taches SET terminee = ?, description = ? WHERE id = ?',
        [terminee !== undefined ? terminee : false, description, id]
      );
      connection.release();

      res.json({ message: 'Tâche mise à jour' });
    } catch (error) {
      res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
  }

  static async deleteTache(req, res) {
    try {
      const { id } = req.params;
      const connection = await pool.getConnection();
      await connection.query('DELETE FROM taches WHERE id = ?', [id]);
      connection.release();

      res.json({ message: 'Tâche supprimée' });
    } catch (error) {
      res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
  }
}

module.exports = TacheController;
