const express = require('express');
const route = express.Router();
const Appareil = require('../models/appareil.model');

// GET tous les appareils
route.get('/', (req, res) => {
  Appareil.find()
    .then((appareils) => res.status(200).json(appareils))
    .catch((error) => res.status(400).json({ error }));
});

// GET un appareil par ID
route.get('/:id', (req, res) => {
  Appareil.findOne({ _id: req.params.id })
    .then((appareil) => res.status(200).json(appareil))
    .catch((error) => res.status(404).json({ error }));
});

// POST créer un nouvel appareil
route.post('/', (req, res) => {
  const appareil = new Appareil({
    ...req.body
  });
  appareil
    .save()
    .then(() => res.status(201).json({ message: 'Appareil enregistré !' }))
    .catch((error) => res.status(400).json({ error }));
});

// DELETE supprimer un appareil
route.delete('/:id', (req, res) => {
  Appareil.deleteOne({ _id: req.params.id })
    .then(() => res.status(200).json({ message: 'Appareil supprimé !' }))
    .catch((error) => res.status(400).json({ error }));
});

// PUT modifier un appareil
route.put('/:id', (req, res) => {
  Appareil.updateOne(
    { _id: req.params.id },
    { ...req.body, _id: req.params.id }
  )
    .then(() => res.status(200).json({ message: 'Appareil modifié !' }))
    .catch((error) => res.status(400).json({ error }));
});

module.exports = route;
