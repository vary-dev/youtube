const Channel = require('../models/Channel');
const User = require('../models/User');
const cloudinary = require('../config/cloudinary');
const { FOLDERS } = require('../config/cloudinary');

// @desc    Create a channel
// @route   POST /api/channels
exports.createChannel = async (req, res, next) => {
  try {
    const { name, description } = req.body;
    const userId = req.user.id;

    // Check if user already has a channel
    const existing = await Channel.findOne({ owner: userId });
    if (existing) {
      return res.status(400).json({ message: 'You already have a channel' });
    }

    // Check if channel name is unique
    const nameExists = await Channel.findOne({ name });
    if (nameExists) {
      return res.status(400).json({ message: 'Channel name already taken' });
    }

    const channel = new Channel({
      owner: userId,
      name,
      description,
    });

    await channel.save();

    // Update user with channelId
    await User.findByIdAndUpdate(userId, { channelId: channel._id });

    res.status(201).json(channel);
  } catch (err) {
    next(err);
  }
};

// @desc    Get channel by ID
// @route   GET /api/channels/:id
exports.getChannel = async (req, res, next) => {
  try {
    const channel = await Channel.findById(req.params.id)
      .populate('owner', 'username email avatar');
    if (!channel) {
      return res.status(404).json({ message: 'Channel not found' });
    }
    res.json(channel);
  } catch (err) {
    next(err);
  }
};

// @desc    Update channel (owner only)
// @route   PUT /api/channels/:id
exports.updateChannel = async (req, res, next) => {
  try {
    const channel = await Channel.findById(req.params.id);
    if (!channel) {
      return res.status(404).json({ message: 'Channel not found' });
    }

    // Check ownership
    if (channel.owner.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const { name, description } = req.body;
    if (name) channel.name = name;
    if (description) channel.description = description;

    // If banner file uploaded, we'll handle via separate route or multipart
    // For simplicity, we'll handle banner update separately

    await channel.save();
    res.json(channel);
  } catch (err) {
    next(err);
  }
};

// @desc    Upload channel banner
// @route   POST /api/channels/:id/banner
exports.uploadBanner = async (req, res, next) => {
  try {
    const channel = await Channel.findById(req.params.id);
    if (!channel) return res.status(404).json({ message: 'Channel not found' });
    if (channel.owner.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    // Upload to Cloudinary
    const result = await cloudinary.uploader.upload(req.file.buffer, {
      resource_type: 'image',
      folder: FOLDERS.BANNERS,
      public_id: `${channel._id}_${Date.now()}`,
    });

    channel.banner = result.secure_url;
    await channel.save();
    res.json({ banner: channel.banner });
  } catch (err) {
    next(err);
  }
};