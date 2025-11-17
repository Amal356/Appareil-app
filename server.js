const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();

// Middleware pour parser le JSON
app.use(express.json());

const mongoUri =
  process.env.MONGODB_URI ||
  'mongodb+srv://amal:amal123@cluster0.vzffk6n.mongodb.net/appareilsDB?retryWrites=true&w=majority&appName=Cluster0';

// Connexion à MongoDB
mongoose
  .connect(mongoUri)
  .then(() => console.log('Connexion à MongoDB réussie !'))
  .catch((error) => console.log('Connexion à MongoDB échouée !', error.message));

// CORS middleware
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content, Accept, Content-Type, Authorization');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
  next();
});

// Routes API
const routeAppareil = require('./backend/routes/appareil.route');
app.use('/api/appareils', routeAppareil);

// Servir les fichiers statiques du frontend Angular
app.use(express.static(path.join(__dirname, 'backend/public')));

// Rediriger toutes les autres routes vers index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'backend/public/index.html'));
});

// Démarrer le serveur
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}...`);
});
