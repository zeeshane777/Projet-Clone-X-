const FollowModel = require('../models/Follow.model');
const UtilisateurModel = require('../models/Utilisateur.model');

const followUser = async (req, res) => {
  try {
    const followerId = req.auth.id;
    const { userId: followingId } = req.body;

    if (!followingId) {
      return res.status(400).json({ message: 'userId is required' });
    }
    if (followerId === followingId) {
      return res.status(400).json({ message: 'cannot follow yourself' });
    }

    const target = await UtilisateurModel.findById(followingId);
    if (!target) {
      return res.status(404).json({ message: 'target user not found' });
    }

    const existing = await FollowModel.findOne({ follower: followerId, following: followingId });
    if (existing) {
      return res.status(200).json({ message: 'already following' });
    }

    await FollowModel.create({ follower: followerId, following: followingId });
    return res.status(201).json({ message: 'followed successfully' });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(200).json({ message: 'already following' });
    }
    return res.status(500).json({ message: error.message });
  }
};

const unfollowUser = async (req, res) => {
  try {
    const followerId = req.auth.id;
    const { userId: followingId } = req.body;

    if (!followingId) {
      return res.status(400).json({ message: 'userId is required' });
    }

    const existing = await FollowModel.findOne({ follower: followerId, following: followingId });
    if (!existing) {
      return res.status(404).json({ message: 'follow relation not found' });
    }

    await FollowModel.deleteOne({ _id: existing._id });
    return res.status(200).json({ message: 'unfollowed successfully' });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = { follow: followUser, unfollow: unfollowUser };
