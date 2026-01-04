const mongoose = require('mongoose');

const ReTweetSchema = mongoose.Schema(
  {
    tweet: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Tweet',
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'utilisateur',
      required: true,
    },
  },
  { timestamps: { createdAt: true, updatedAt: true } }
);

ReTweetSchema.index({ tweet: 1, user: 1 }, { unique: true });

module.exports = mongoose.model('ReTweet', ReTweetSchema);
