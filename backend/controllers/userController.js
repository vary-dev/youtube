const User = require('../models/User');
const Video = require('../models/Video');
const Channel = require('../models/Channel');
const cloudinary = require('../config/cloudinary');
const { FOLDERS } = require('../config/cloudinary');

// @desc    Get user profile
// @route   GET /api/users/:id
exports.getUserProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id)
      .select('-password')
      .populate('channelId');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    next(err);
  }
};

// @desc    Update current user profile
// @route   PUT /api/users/me
exports.updateUserProfile = async (req, res, next) => {
  try {
    const { username, email } = req.body;
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    if (username) user.username = username;
    if (email) user.email = email;

    await user.save();
    res.json({ message: 'Profile updated', user: { id: user._id, username: user.username, email: user.email, avatar: user.avatar } });
  } catch (err) {
    next(err);
  }
};

// @desc    Upload avatar
// @route   POST /api/users/me/avatar
exports.uploadAvatar = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
    const user = await User.findById(req.user.id);

    // Upload to Cloudinary
    const result = await cloudinary.uploader.upload(req.file.buffer, {
      resource_type: 'image',
      folder: FOLDERS.AVATARS,
      public_id: `${user._id}_${Date.now()}`,
    });

    user.avatar = result.secure_url;
    await user.save();
    res.json({ avatar: user.avatar });
  } catch (err) {
    next(err);
  }
};

// @desc    Get user's videos
// @route   GET /api/users/:id/videos
exports.getUserVideos = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    // If user has a channel, get videos from that channel
    if (!user.channelId) return res.json({ videos: [] });
    const videos = await Video.find({ channel: user.channelId })
      .sort({ createdAt: -1 })
      .populate('channel', 'name');
    res.json(videos);
  } catch (err) {
    next(err);
  }
};

// @desc    Get user's channels (only one)
// @route   GET /api/users/:id/channels
exports.getUserChannels = async (req, res, next) => {
  try {
    const channels = await Channel.find({ owner: req.params.id });
    res.json(channels);
  } catch (err) {
    next(err);
  }
};