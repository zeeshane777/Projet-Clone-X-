const TweetModel = require('../models/Tweet.model');

const retweet = async (req, res) => {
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

    const already = tweet.retweet.some((id) => id.toString() === userId);
    if (already) {
      return res.status(200).json({ message: 'already retweeted' });
    }

    await TweetModel.updateOne({ _id: tweetId }, { $addToSet: { retweet: userId } });
    return res.status(201).json({ message: 'retweeted successfully' });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const unretweet = async (req, res) => {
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

    const already = tweet.retweet.some((id) => id.toString() === userId);
    if (!already) {
      return res.status(404).json({ message: 'retweet not found' });
    }

    await TweetModel.updateOne({ _id: tweetId }, { $pull: { retweet: userId } });
    return res.status(200).json({ message: 'unretweeted successfully' });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = { retweet, unretweet };
