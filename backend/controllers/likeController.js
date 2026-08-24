const Like = require('../models/Like');
const Video = require('../models/Video');
const Comment = require('../models/Comment');

// @desc    Toggle like on a video
// @route   POST /api/likes/video/:videoId
exports.toggleVideoLike = async (req, res, next) => {
  try {
    const videoId = req.params.videoId;
    const userId = req.user.id;

    const video = await Video.findById(videoId);
    if (!video) return res.status(404).json({ message: 'Video not found' });

    const existing = await Like.findOne({ user: userId, target: videoId, targetType: 'Video' });

    if (existing) {
      await existing.deleteOne();
      video.likesCount = Math.max(0, video.likesCount - 1);
      await video.save();
      // Emit
      const io = req.app.get('io');
      io.to(`video-${videoId}`).emit('like-updated', { videoId, likesCount: video.likesCount });
      return res.json({ message: 'Unliked', likesCount: video.likesCount, liked: false });
    } else {
      const like = new Like({ user: userId, target: videoId, targetType: 'Video' });
      await like.save();
      video.likesCount += 1;
      await video.save();
      const io = req.app.get('io');
      io.to(`video-${videoId}`).emit('like-updated', { videoId, likesCount: video.likesCount });
      return res.json({ message: 'Liked', likesCount: video.likesCount, liked: true });
    }
  } catch (err) {
    next(err);
  }
};

// @desc    Toggle like on a comment
// @route   POST /api/likes/comment/:commentId
exports.toggleCommentLike = async (req, res, next) => {
  try {
    const commentId = req.params.commentId;
    const userId = req.user.id;

    const comment = await Comment.findById(commentId);
    if (!comment) return res.status(404).json({ message: 'Comment not found' });

    const existing = await Like.findOne({ user: userId, target: commentId, targetType: 'Comment' });

    if (existing) {
      await existing.deleteOne();
      comment.likesCount = Math.max(0, comment.likesCount - 1);
      await comment.save();
      return res.json({ message: 'Unliked', likesCount: comment.likesCount, liked: false });
    } else {
      const like = new Like({ user: userId, target: commentId, targetType: 'Comment' });
      await like.save();
      comment.likesCount += 1;
      await comment.save();
      return res.json({ message: 'Liked', likesCount: comment.likesCount, liked: true });
    }
  } catch (err) {
    next(err);
  }
};

// @desc    Get like status and count for a video
// @route   GET /api/likes/video/:videoId/status
exports.getVideoLikeStatus = async (req, res, next) => {
  try {
    const videoId = req.params.videoId;
    const userId = req.user.id;

    const video = await Video.findById(videoId).select('likesCount');
    if (!video) return res.status(404).json({ message: 'Video not found' });

    const liked = await Like.exists({ user: userId, target: videoId, targetType: 'Video' });

    res.json({ likesCount: video.likesCount, liked: !!liked });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all videos the current user has liked
// @route   GET /api/likes/videos
exports.getLikedVideos = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const likes = await Like.find({ user: userId, targetType: 'Video' })
      .sort({ createdAt: -1 })
      .populate({
        path: 'target',
        populate: [
          { path: 'channel', select: 'name owner subscribersCount' },
          { path: 'uploader', select: 'username avatar' },
        ],
      });

    // Drop any likes whose video was deleted, and unwrap to plain video docs
    const videos = likes.map((like) => like.target).filter(Boolean);

    res.json({ videos, total: videos.length });
  } catch (err) {
    next(err);
  }
};