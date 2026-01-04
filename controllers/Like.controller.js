const LikeModel = require('../models/Like.model');
const TweetModel = require('../models/Tweet.model');

const likeTweet = async (req, res) => {
  try {
    const userId = req.auth.id;
    const { tweetId } = req.body;

    if (!tweetId) {
      return res.status(400).json({ message: 'tweetId is required' });
    }

    const tweet = await TweetModel.findById(tweetId);
    if (!tweet) {
      return res.status(404).json({ message: 'tweet not found' });
    }

    const existing = await LikeModel.findOne({ tweet: tweetId, user: userId });
    if (existing) {
      return res.status(200).json({ message: 'already liked' });
    }

    await LikeModel.create({ tweet: tweetId, user: userId });
    await TweetModel.updateOne({ _id: tweetId }, { $addToSet: { likes: userId } });

    return res.status(201).json({ message: 'liked successfully' });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(200).json({ message: 'already liked' });
    }
    return res.status(500).json({ message: error.message });
  }
};

const unlikeTweet = async (req, res) => {
  try {
    const userId = req.auth.id;
    const { tweetId } = req.body;

    if (!tweetId) {
      return res.status(400).json({ message: 'tweetId is required' });
    }

    const existing = await LikeModel.findOne({ tweet: tweetId, user: userId });
    if (!existing) {
      return res.status(404).json({ message: 'like not found' });
    }

    await LikeModel.deleteOne({ _id: existing._id });
    await TweetModel.updateOne({ _id: tweetId }, { $pull: { likes: userId } });

    return res.status(200).json({ message: 'unliked successfully' });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = { like: likeTweet, unlike: unlikeTweet };
