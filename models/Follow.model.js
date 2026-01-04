const mongoose = require('mongoose');

const FollowSchema = mongoose.Schema(
  {
    follower: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'utilisateur',
      required: true,
    },
    following: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'utilisateur',
      required: true,
    },
  },
  { timestamps: { createdAt: true, updatedAt: true } }
);


FollowSchema.index({ follower: 1, following: 1 }, { unique: true });

module.exports = mongoose.model('Follow', FollowSchema);
