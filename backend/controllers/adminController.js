const User = require('../models/User');
const Video = require('../models/Video');
const Comment = require('../models/Comment');
const Channel = require('../models/Channel');
const cloudinary = require('../config/cloudinary');
const { FOLDERS } = require('../config/cloudinary');

// @desc    Get dashboard stats
// @route   GET /api/admin/stats
exports.getStats = async (req, res, next) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalVideos = await Video.countDocuments();
    const totalComments = await Comment.countDocuments();
    const totalViews = await Video.aggregate([{ $group: { _id: null, total: { $sum: '$viewsCount' } } }]);

    res.json({
      totalUsers,
      totalVideos,
      totalComments,
      totalViews: totalViews[0]?.total || 0,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all videos (admin)
// @route   GET /api/admin/videos
exports.getAllVideos = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const videos = await Video.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate('channel', 'name owner')
      .populate('uploader', 'username avatar');

    const total = await Video.countDocuments();

    res.json({
      videos,
      total,
      page,
      pages: Math.ceil(total / limit),
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete any video (admin)
// @route   DELETE /api/admin/videos/:id
exports.adminDeleteVideo = async (req, res, next) => {
  try {
    const video = await Video.findById(req.params.id);
    if (!video) return res.status(404).json({ message: 'Video not found' });

    // Delete from Cloudinary if source is cloudinary
    if (video.sourceType === 'cloudinary') {
      const urlParts = video.videoUrl.split('/');
      const filename = urlParts[urlParts.length - 1];
      const publicId = filename.split('.')[0];
      await cloudinary.uploader.destroy(`${FOLDERS.VIDEOS}/${publicId}`, { resource_type: 'video' });
    }

    // Decrement channel videos count
    if (video.channel) {
      await Channel.findByIdAndUpdate(video.channel, { $inc: { videosCount: -1 } });
    }

    await Video.findByIdAndDelete(req.params.id);
    res.json({ message: 'Video deleted by admin' });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all users (admin)
// @route   GET /api/admin/users
exports.getUsers = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const users = await User.find()
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate('channelId', 'name subscribersCount');

    const total = await User.countDocuments();

    res.json({
      users,
      total,
      page,
      pages: Math.ceil(total / limit),
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update user role
// @route   PUT /api/admin/users/:id/role
exports.updateUserRole = async (req, res, next) => {
  try {
    const { role } = req.body;
    if (!['user', 'admin'].includes(role)) {
      return res.status(400).json({ message: 'Invalid role' });
    }
    const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true });
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    next(err);
  }
};