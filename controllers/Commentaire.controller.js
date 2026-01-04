const CommentaireModel = require('../models/Commentaire.model');
const TweetModel = require('../models/Tweet.model');

const commenter = async (req, res) => {
  try {
    const authorId = req.auth.id;
    const { tweetId, content } = req.body;

    if (!tweetId || !content) {
      return res.status(400).json({ message: 'tweetId and content are required' });
    }

    const tweet = await TweetModel.findById(tweetId);
    if (!tweet) {
      return res.status(404).json({ message: 'tweet not found' });
    }

    const commentaire = await CommentaireModel.create({
      tweet: tweetId,
      author: authorId,
      content,
    });

    return res.status(201).json({ message: 'comment added', data: commentaire });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const uncommenter = async (req, res) => {
  try {
    const authorId = req.auth.id;
    const { commentId } = req.body;

    if (!commentId) {
      return res.status(400).json({ message: 'commentId is required' });
    }

    const existing = await CommentaireModel.findOne({ _id: commentId, author: authorId });
    if (!existing) {
      return res.status(404).json({ message: 'comment not found' });
    }

    await CommentaireModel.deleteOne({ _id: commentId });
    return res.status(200).json({ message: 'comment deleted' });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = { commenter, uncommenter };
