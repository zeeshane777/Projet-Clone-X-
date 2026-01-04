const mongoose = require('mongoose');

const TweetSchema = mongoose.Schema(
  {
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'utilisateur', 
      required: true,
    },
    content: {
      type: String,
      maxLength: 280,
      default: '',
    },
    image: {
      type: String,
      default: null,
    },
    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'utilisateur',
      },
    ],
    retweet: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'utilisateur',
      },
    ],
  },
  { timestamps: { createdAt: true, updatedAt: true } }
);

module.exports = mongoose.model('Tweet', TweetSchema);
