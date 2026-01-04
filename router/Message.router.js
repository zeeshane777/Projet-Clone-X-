const express = require('express');
const router = express.Router();
const auth = require('../middleswares/auth');
const MessageController = require('../controllers/Message.controller');


router.post('/send', auth, MessageController.send);

module.exports = router;
