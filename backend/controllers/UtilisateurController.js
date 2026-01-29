const pool = require('../config/database');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

class UtilisateurController {
  static async login(req, res) {
    try {
      const { email, mot_de_passe } = req.body;

      if (!email || !mot_de_passe) {
        return res.status(400).json({ message: 'Email et mot de passe requis' });
      }

      const connection = await pool.getConnection();
      const [utilisateurs] = await connection.query(
        'SELECT u.*, r.nom as role_nom FROM utilisateurs u JOIN roles r ON u.role_id = r.id WHERE u.email = ?',
        [email]
      );
      connection.release();

      if (utilisateurs.length === 0) {
        return res.status(401).json({ message: 'Identifiants invalides' });
      }

      const utilisateur = utilisateurs[0];
      const motDePasseValide = await bcrypt.compare(mot_de_passe, utilisateur.mot_de_passe);

      if (!motDePasseValide) {
        return res.status(401).json({ message: 'Identifiants invalides' });
      }

      const token = jwt.sign(
        { id: utilisateur.id, email: utilisateur.email, role: utilisateur.role_nom },
        process.env.JWT_SECRET,
        { expiresIn: '24h' }
      );

      res.json({
        message: 'Connexion réussie',
        token,
        utilisateur: {
          id: utilisateur.id,
          nom: utilisateur.nom,
          prenom: utilisateur.prenom,
          email: utilisateur.email,
          role: utilisateur.role_nom
        }
      });
    } catch (error) {
      res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
  }

  static async getAllUtilisateurs(req, res) {
    try {
      const connection = await pool.getConnection();
      const [utilisateurs] = await connection.query(
        'SELECT u.id, u.nom, u.prenom, u.email, u.actif, r.nom as role FROM utilisateurs u JOIN roles r ON u.role_id = r.id'
      );
      connection.release();

      res.json(utilisateurs);
    } catch (error) {
      res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
  }

  static async getUtilisateurById(req, res) {
    try {
      const { id } = req.params;
      const connection = await pool.getConnection();
      const [utilisateurs] = await connection.query(
        'SELECT u.*, r.nom as role FROM utilisateurs u JOIN roles r ON u.role_id = r.id WHERE u.id = ?',
        [id]
      );
      connection.release();

      if (utilisateurs.length === 0) {
        return res.status(404).json({ message: 'Utilisateur non trouvé' });
      }

      res.json(utilisateurs[0]);
    } catch (error) {
      res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
  }

  static async createUtilisateur(req, res) {
    try {
      const { nom, prenom, email, motdepasse, role, filiere, specialite, telephone, matricule, photo } = req.body;

      if (!nom || !prenom || !email || !motdepasse) {
        return res.status(400).json({ message: 'Prénom, nom, email et mot de passe requis' });
      }

      // Validation basique de l'email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({ message: 'Email invalide' });
      }

      // Déterminer le role_id basé sur le paramètre role (DOCTORANT, ENCADREUR, ADMINISTRATEUR)
      let role_id = 1; // DOCTORANT par défaut
      if (role === 'ENCADREUR') {
        role_id = 2;
      } else if (role === 'ADMINISTRATEUR') {
        role_id = 3;
      }

      const hashedPassword = await bcrypt.hash(motdepasse, 10);

      const connection = await pool.getConnection();
      try {
        const [result] = await connection.query(
          'INSERT INTO utilisateurs (nom, prenom, email, mot_de_passe, role_id, filiere, specialite, telephone, matricule, photo) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
          [nom, prenom, email, hashedPassword, role_id, filiere || null, specialite || null, telephone || null, matricule || null, photo || null]
        );
        connection.release();

        res.status(201).json({
          success: true,
          message: 'Utilisateur créé avec succès',
          utilisateur: {
            id: result.insertId,
            nom,
            prenom,
            email,
            role,
            filiere,
            specialite,
            telephone,
            matricule,
            photo: photo ? 'Photo téléchargée' : null
          }
        });
      } catch (dbError) {
        connection.release();
        // Gestion d'erreur pour email déjà existant
        if (dbError && (dbError.code === 'ER_DUP_ENTRY' || dbError.errno === 1062)) {
          return res.status(400).json({ message: 'Adresse email déjà utilisée' });
        }
        throw dbError;
      }
    } catch (error) {
      res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
  }

  static async updateUtilisateur(req, res) {
    try {
      const { id } = req.params;
      const { nom, prenom, email, actif } = req.body;

      const connection = await pool.getConnection();
      await connection.query(
        'UPDATE utilisateurs SET nom = ?, prenom = ?, email = ?, actif = ? WHERE id = ?',
        [nom, prenom, email, actif, id]
      );
      connection.release();

      res.json({ message: 'Utilisateur mis à jour avec succès' });
    } catch (error) {
      res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
  }

  static async deleteUtilisateur(req, res) {
    try {
      const { id } = req.params;
      const connection = await pool.getConnection();
      await connection.query('DELETE FROM utilisateurs WHERE id = ?', [id]);
      connection.release();

      res.json({ message: 'Utilisateur supprimé avec succès' });
    } catch (error) {
      res.status(500).json({ message: 'Erreur serveur', error: error.message });
    }
  }
}

module.exports = UtilisateurController;
