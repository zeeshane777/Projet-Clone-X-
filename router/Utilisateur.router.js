const express =  require('express');
const router = express.Router();

const UtilisateurController = require('../controllers/Utilisateur.controller');

router.post('/register', UtilisateurController.register);
router.post('/login', UtilisateurController.login);


 module.exports = router



