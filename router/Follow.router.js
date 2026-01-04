const express = require('express');
const router = express.Router();
const auth = require('../middleswares/auth');
const FollowController = require('../controllers/Follow.controller');


router.post('/suivre', auth, FollowController.follow);


router.post('/unfollow', auth, FollowController.unfollow);

module.exports = router;
