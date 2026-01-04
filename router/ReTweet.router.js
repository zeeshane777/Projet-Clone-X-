const express = require('express');
const router = express.Router();
const auth = require('../middleswares/auth');
const ReTweetController = require('../controllers/ReTweet.controller');

router.post('/retweeter', auth, ReTweetController.retweet);

router.post('/unretweet', auth, ReTweetController.unretweet);

module.exports = router;
