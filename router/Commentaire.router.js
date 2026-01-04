const express = require('express');
const router = express.Router();
const auth = require('../middleswares/auth');
const CommentaireController = require('../controllers/Commentaire.controller');

router.post('/commenter', auth, CommentaireController.commenter);

router.post('/uncommenter', auth, CommentaireController.uncommenter);

module.exports = router;
