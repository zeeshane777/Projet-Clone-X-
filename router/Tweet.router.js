const express = require('express');
const router = express.Router();
const auth = require('../middleswares/auth');
const TweetController = require('../controllers/Tweet.controller');

router.post('/tweeter', auth, TweetController.post);

module.exports = router;
