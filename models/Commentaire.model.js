const mongoose = require('mongoose');

const CommentaireSchema = mongoose.Schema(
  {
    tweet: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Tweet',
      required: true,
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'utilisateur',
      required: true,
    },
    content: {
      type: String,
      required: true,
      trim: true,
      maxLength: 280,
    },
  },
  { timestamps: { createdAt: true, updatedAt: true } }
);

module.exports = mongoose.model('Commentaire', CommentaireSchema);
