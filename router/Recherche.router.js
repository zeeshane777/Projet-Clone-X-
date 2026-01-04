const express = require('express');
const router = express.Router();
const RechercheController = require('../controllers/Recherche.controller');

router.get('/tendances', RechercheController.tendances);

module.exports = router;
