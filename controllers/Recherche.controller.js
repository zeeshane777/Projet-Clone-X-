const TweetModel = require('../models/Tweet.model');

const tendances = async (req, res) => {
  try {
    const limit = Number(req.query.limit) || 5;

    const results = await TweetModel.aggregate([
      {
        $addFields: {
          score: {
            $add: [{ $size: '$likes' }, { $size: '$retweet' }],
          },
        },
      },
      { $sort: { score: -1, createdAt: -1 } },
      { $limit: limit },
    ]);

    return res.status(200).json({ tendances: results });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = { tendances };
