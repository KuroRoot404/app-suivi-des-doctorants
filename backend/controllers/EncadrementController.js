const pool = require('../config/database');

class EncadrementController {
  static async assignDoctorant(req, res) {
    try {
      const { encadreur_id, doctorant_id } = req.body;

      if (!encadreur_id || !doctorant_id) {
        return res.status(400).json({ message: 'Champs requis manquants' });
      }

      const connection = await pool.getConnection();

      // Check if doctorant already has an active assignment
      const [existing] = await connection.query(
        'SELECT id FROM encadrements WHERE doctorant_id = ? AND actif = TRUE',
        [doctorant_id]
      );

      if (existing.length > 0) {
        // Option 1: Error - already assigned
        // return res.status(400).json({ message: 'Ce doctorant est déjà assigné à un encadreur.' });

        // Option 2 (User Preference Interpretation: "cannot be followed by two"):
        // We deactivate the old assignment and create the new one, or just update it.
        // Let's update the existing active assignment to inactive first, then create new.
        // Or simply update the encadreur_id if we want to "switch" encadreur.
        // "Un etudiant ne peut pas etre suivi par deux" suggests preventing the second one, 
        // BUT usually in these systems, assigning a new one implies switching.
        // However, user said "Enregistrer ca marche pas" previously when it was broken.
        // Let's assume strict prevention first as it's safer, but user might want "switch".
        // Let's go with "Update existing to Inactive" then "Insert New".

        await connection.query(
          'UPDATE encadrements SET actif = FALSE WHERE doctorant_id = ?',
          [doctorant_id]
        );
      }

      const [result] = await connection.query(
        'INSERT INTO encadrements (encadreur_id, doctorant_id) VALUES (?, ?)',
        [encadreur_id, doctorant_id]
      );
      connection.release();

      res.status(201).json({
        message: 'Doctorant assigné avec succès',
        id: result.insertId
      });
    } catch (error) {
      res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
  }

  static async getDoctorantsByEncadreur(req, res) {
    try {
      const { encadreur_id } = req.params;
      const connection = await pool.getConnection();
      const [doctorants] = await connection.query(
        `SELECT u.id, u.nom, u.prenom, u.email, u.actif, e.id as encadrement_id
         FROM utilisateurs u
         JOIN encadrements e ON u.id = e.doctorant_id
         WHERE e.encadreur_id = ? AND e.actif = TRUE`,
        [encadreur_id]
      );
      connection.release();

      res.json(doctorants);
    } catch (error) {
      res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
  }

  static async getEncadreurByDoctorant(req, res) {
    try {
      const { doctorant_id } = req.params;
      const connection = await pool.getConnection();
      const [encadrement] = await connection.query(
        `SELECT u.id, u.nom, u.prenom, u.email
         FROM utilisateurs u
         JOIN encadrements e ON u.id = e.encadreur_id
         WHERE e.doctorant_id = ? AND e.actif = TRUE LIMIT 1`,
        [doctorant_id]
      );
      connection.release();

      if (encadrement.length === 0) {
        return res.status(404).json({ message: 'Aucun encadreur assigné' });
      }

      res.json(encadrement[0]);
    } catch (error) {
      res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
  }

  static async removeDoctorant(req, res) {
    try {
      const { id } = req.params;
      const connection = await pool.getConnection();
      await connection.query(
        'UPDATE encadrements SET actif = FALSE WHERE id = ?',
        [id]
      );
      connection.release();

      res.json({ message: 'Doctorant retiré' });
    } catch (error) {
      res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
  }
}

module.exports = EncadrementController;
