const WatchLater = require('../models/WatchLater');
const Video = require('../models/Video');

// @desc    Add or remove a video from the current user's Watch later list
// @route   POST /api/watch-later/:videoId
exports.toggleWatchLater = async (req, res, next) => {
  try {
    const videoId = req.params.videoId;
    const userId = req.user.id;

    const video = await Video.findById(videoId);
    if (!video) return res.status(404).json({ message: 'Video not found' });

    const existing = await WatchLater.findOne({ user: userId, video: videoId });

    if (existing) {
      await existing.deleteOne();
      return res.json({ message: 'Removed from Watch later', saved: false });
    } else {
      await WatchLater.create({ user: userId, video: videoId });
      return res.json({ message: 'Added to Watch later', saved: true });
    }
  } catch (err) {
    next(err);
  }
};

// @desc    Check whether a video is in the current user's Watch later list
// @route   GET /api/watch-later/:videoId/status
exports.getWatchLaterStatus = async (req, res, next) => {
  try {
    const videoId = req.params.videoId;
    const userId = req.user.id;

    const saved = await WatchLater.exists({ user: userId, video: videoId });

    res.json({ saved: !!saved });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all videos in the current user's Watch later list
// @route   GET /api/watch-later
exports.getWatchLaterVideos = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const entries = await WatchLater.find({ user: userId })
      .sort({ createdAt: -1 })
      .populate({
        path: 'video',
        populate: [
          { path: 'channel', select: 'name owner subscribersCount' },
          { path: 'uploader', select: 'username avatar' },
        ],
      });

    // Drop any entries whose video was deleted, and unwrap to plain video docs
    const videos = entries.map((entry) => entry.video).filter(Boolean);

    res.json({ videos, total: videos.length });
  } catch (err) {
    next(err);
  }
};
