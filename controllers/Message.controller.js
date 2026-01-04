const ModelMessage = require('../models/Message.model');

const sendMessage = async (req, res) => {
  try {
    const { receiver, content } = req.body;
    if (!receiver || !content) {
      return res.status(400).json({ message: 'receiver and content are required' });
    }

    const messageData = {
      sender: req.auth.id,
      receiver,
      content,
    };

    const message = await ModelMessage.create(messageData);
    return res.status(201).json({ message: 'message sent successfully', data: message });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = { send: sendMessage };
