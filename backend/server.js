const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware - AUGMENTER LES LIMITES DE PAYLOAD EN PREMIER
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Routes
app.use('/api/utilisateurs', require('./routes/utilisateurs'));
app.use('/api/pointages', require('./routes/pointages'));
app.use('/api/rapports', require('./routes/rapports'));
app.use('/api/taches', require('./routes/taches'));
app.use('/api/notifications', require('./routes/notifications'));
app.use('/api/encadrements', require('./routes/encadrements'));

// Test route
app.get('/', (req, res) => {
  res.json({ message: 'Bienvenue sur le serveur Labo Suivi' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Erreur serveur interne' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Serveur lancé sur le port ${PORT}`);
});
