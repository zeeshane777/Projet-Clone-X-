const express = require('express');
const router = express.Router();
const auth = require('../middleswares/auth');
const LikeController = require('../controllers/Like.controller');

router.post('/liker', auth, LikeController.like);

router.post('/unlike', auth, LikeController.unlike);

module.exports = router;
