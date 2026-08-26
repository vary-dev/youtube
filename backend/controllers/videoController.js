const crypto = require('crypto');
const Video = require('../models/Video');
const Channel = require('../models/Channel');
const User = require('../models/User');
const View = require('../models/View');
const cloudinary = require('../config/cloudinary');
const { FOLDERS, uploadBuffer } = require('../config/cloudinary');
const { default: mongoose } = require('mongoose');

// @desc    Upload a video (or embed YouTube link)
// @route   POST /api/videos
exports.uploadVideo = async (req, res, next) => {
  try {
    const { title, description, category, tags, sourceType, videoUrl } = req.body;
    const videoType = req.body.videoType || 'video';
    const userId = req.user.id;

    // Find user's channel
    const user = await User.findById(userId).populate('channelId');
    if (!user.channelId) {
      return res.status(400).json({ message: 'You must create a channel first' });
    }

    let finalVideoUrl = '';
    let thumbnailUrl = '';
    let duration = 0;

    if (sourceType === 'youtube') {
      // Accept YouTube URL, extract embed link
      // For simplicity, assume user provides embed URL or we parse
      finalVideoUrl = videoUrl; // store as is
      // Optionally fetch thumbnail from YouTube oEmbed
      // For now, we'll generate a default or require upload
      thumbnailUrl = ''; // will be filled later
    } else if (sourceType === 'cloudinary') {
      // Upload video file from request
      const videoFile = req.files?.videoFile?.[0] || req.file;
      if (!videoFile) {
        return res.status(400).json({ message: 'Video file required for cloudinary upload' });
      }

      // Upload to Cloudinary
      const result = await uploadBuffer(videoFile.buffer, {
        resource_type: 'video',
        folder: FOLDERS.VIDEOS,
        public_id: `${Date.now()}_${videoFile.originalname.replace(/\s/g, '_')}`,
      });
      finalVideoUrl = result.secure_url;
      duration = Math.round(result.duration || 0);

      // Generate thumbnail from video using Cloudinary
      const thumbResult = cloudinary.url(result.public_id, {
        resource_type: 'video',
        format: 'jpg',
        width: 640,
        height: 360,
        crop: 'fill',
        secure: true,
      });
      thumbnailUrl = thumbResult;
    } else {
      return res.status(400).json({ message: 'Invalid sourceType' });
    }

    // Handle optional thumbnail file upload
    if (req.files && req.files.thumbnail) {
      const thumbFile = req.files.thumbnail[0];
      const thumbResult = await uploadBuffer(thumbFile.buffer, {
        resource_type: 'image',
        folder: FOLDERS.THUMBNAILS,
        public_id: `${Date.now()}_${thumbFile.originalname.replace(/\s/g, '_')}`,
      });
      thumbnailUrl = thumbResult.secure_url;
    }

    const video = new Video({
      title,
      description,
      thumbnail: thumbnailUrl, // could be updated later
      videoUrl: finalVideoUrl,
      sourceType,
      videoType,
      channel: user.channelId._id,
      uploader: userId,
      category: category || 'General',
      tags: tags ? (Array.isArray(tags) ? tags : tags.split(',').map(t => t.trim())) : [],
      duration,
    });

    await video.save();

    // Increment channel videos count
    await Channel.findByIdAndUpdate(user.channelId._id, { $inc: { videosCount: 1 } });

    res.status(201).json(video);
  } catch (err) {
    next(err);
  }
};

// @desc    Get all videos (with pagination, filtering)
// @route   GET /api/videos
exports.getVideos = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const { category, search, channel, sort } = req.query;

    let filter = { isPublished: true };
    filter.videoType = req.query.videoType === 'short'
      ? 'short'
      : { $in: ['video', null] };
    if (category) filter.category = category;
    if (channel) filter.channel = channel;
    if (search) {
      filter.$text = { $search: search };
    }

    let sortOption = { createdAt: -1 };
    if (sort === 'views') sortOption = { viewsCount: -1 };
    else if (sort === 'likes') sortOption = { likesCount: -1 };
    else if (sort === 'oldest') sortOption = { createdAt: 1 };

    const videos = await Video.find(filter)
      .sort(sortOption)
      .skip(skip)
      .limit(limit)
      .populate('channel', 'name owner')
      .populate('uploader', 'username avatar');

    const total = await Video.countDocuments(filter);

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

// @desc    Get a single video by ID (increments view)
// @route   GET /api/videos/:id
exports.getVideoById = async (req, res, next) => {
  try {
    const video = await Video.findById(req.params.id)
      .populate('channel', 'name owner subscribersCount')
      .populate('uploader', 'username avatar');

    if (!video) {
      return res.status(404).json({ message: 'Video not found' });
    }

    // Only count one view per viewer per video.
    // Logged-in users are deduped by their user id; anonymous viewers are
    // deduped by a hash of their IP + user agent (best effort, not perfect,
    // but stops the same person refreshing the page from inflating the count).
    try {
      const viewRecord = req.user
        ? { video: video._id, user: req.user.id }
        : {
            video: video._id,
            anonId: crypto
              .createHash('sha256')
              .update(`${req.ip}:${req.headers['user-agent'] || ''}`)
              .digest('hex'),
          };

      await View.create(viewRecord);
      // Only reached if the View doc was new (didn't violate the unique index)
      video.viewsCount += 1;
      await video.save();
    } catch (err) {
      // Duplicate key error (code 11000) just means this viewer already
      // watched this video before — don't increment, don't fail the request.
      if (err.code !== 11000) throw err;
    }

    res.json(video);
  } catch (err) {
    next(err);
  }
};

// @desc    Update video (owner or admin)
// @route   PUT /api/videos/:id
exports.updateVideo = async (req, res, next) => {
  try {
    const video = await Video.findById(req.params.id);
    if (!video) return res.status(404).json({ message: 'Video not found' });

    // Check ownership
    if (video.uploader.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const { title, description, category, tags, thumbnail, videoType } = req.body;
    if (title) video.title = title;
    if (description) video.description = description;
    if (category) video.category = category;
    if (tags) video.tags = tags.split(',').map(t => t.trim());
    if (thumbnail) video.thumbnail = thumbnail; // if uploaded separately
    if (videoType) video.videoType = videoType;

    await video.save();
    res.json(video);
  } catch (err) {
    next(err);
  }
};

// @desc    Delete video (owner or admin)
// @route   DELETE /api/videos/:id
exports.deleteVideo = async (req, res, next) => {
  try {
    const video = await Video.findById(req.params.id);
    if (!video) return res.status(404).json({ message: 'Video not found' });

    if (video.uploader.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    // Delete from Cloudinary if source is cloudinary
    if (video.sourceType === 'cloudinary') {
      const urlParts = video.videoUrl.split('/');
      const filename = urlParts[urlParts.length - 1];
      const publicId = filename.split('.')[0];
      await cloudinary.uploader.destroy(`${FOLDERS.VIDEOS}/${publicId}`, { resource_type: 'video' });
    }

    // Decrement channel videos count
    await Channel.findByIdAndUpdate(video.channel, { $inc: { videosCount: -1 } });

    await Video.findByIdAndDelete(req.params.id);
    res.json({ message: 'Video deleted' });
  } catch (err) {
    next(err);
  }
};

// @desc    Search videos by title/description
// @route   GET /api/videos/search?q=query
exports.searchVideos = async (req, res, next) => {
  try {
    const query = req.query.q || '';
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    let filter = { isPublished: true, videoType: { $in: ['video', null] } };
    if (query) {
      filter.$text = { $search: query };
    }

    const videos = await Video.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate('channel', 'name owner')
      .populate('uploader', 'username avatar');

    const total = await Video.countDocuments(filter);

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

// @desc    Get trending videos (last 7 days)
// @route   GET /api/videos/trending
exports.getTrending = async (req, res, next) => {
  try {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const videos = await Video.aggregate([
      { $match: { uploadDate: { $gte: sevenDaysAgo }, isPublished: true, videoType: { $in: ['video', null] } } },
      { $addFields: { score: { $add: ['$viewsCount', { $multiply: ['$likesCount', 2] }] } } },
      { $sort: { score: -1 } },
      { $limit: 10 },
      {
        $lookup: {
          from: 'channels',
          localField: 'channel',
          foreignField: '_id',
          as: 'channel',
        }
      },
      { $unwind: '$channel' },
      {
        $lookup: {
          from: 'users',
          localField: 'uploader',
          foreignField: '_id',
          as: 'uploader',
        }
      },
      { $unwind: '$uploader' },
      { $project: { title: 1, thumbnail: 1, viewsCount: 1, likesCount: 1, channel: { name: 1 }, uploader: { username: 1, avatar: 1 } } }
    ]);

    res.json(videos);
  } catch (err) {
    next(err);
  }
};

// @desc    Get categories currently used by published regular videos
// @route   GET /api/videos/categories
exports.getCategories = async (req, res, next) => {
  try {
    const categories = await Video.distinct('category', {
      isPublished: true,
      videoType: { $in: ['video', null] },
    });
    res.json({ categories: categories.filter(Boolean).sort((a, b) => a.localeCompare(b)) });
  } catch (err) {
    next(err);
  }
};