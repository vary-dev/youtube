const Comment = require('../models/Comment');
const Video = require('../models/Video');

// @desc    Add comment
// @route   POST /api/comments
exports.addComment = async (req, res, next) => {
  try {
    const { videoId, content, parentCommentId } = req.body;
    const userId = req.user.id;

    const video = await Video.findById(videoId);
    if (!video) return res.status(404).json({ message: 'Video not found' });

    const comment = new Comment({
      video: videoId,
      user: userId,
      content,
      parentComment: parentCommentId || null,
    });

    await comment.save();
    await Video.findByIdAndUpdate(videoId, { $inc: { commentsCount: 1 } });

    await comment.populate('user', 'username avatar');

    // Socket emit
    const io = req.app.get('io');
    io.to(`video-${videoId}`).emit('new-comment', comment);

    res.status(201).json(comment);
  } catch (err) {
    next(err);
  }
};

// @desc    Get comments for a video (top-level only)
// @route   GET /api/comments/video/:videoId
exports.getComments = async (req, res, next) => {
  try {
    const videoId = req.params.videoId;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const comments = await Comment.find({ video: videoId, parentComment: null })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate('user', 'username avatar');

    const total = await Comment.countDocuments({ video: videoId, parentComment: null });

    res.json({ comments, total, page, pages: Math.ceil(total / limit) });
  } catch (err) {
    next(err);
  }
};

// @desc    Get replies for a comment
// @route   GET /api/comments/:commentId/replies
exports.getCommentReplies = async (req, res, next) => {
  try {
    const replies = await Comment.find({ parentComment: req.params.commentId })
      .populate('user', 'username avatar')
      .sort({ createdAt: 1 });
    res.json(replies);
  } catch (err) {
    next(err);
  }
};

// @desc    Update comment (owner only)
// @route   PUT /api/comments/:commentId
exports.updateComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.commentId);
    if (!comment) return res.status(404).json({ message: 'Comment not found' });
    if (comment.user.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const { content } = req.body;
    if (content) comment.content = content;
    await comment.save();
    res.json(comment);
  } catch (err) {
    next(err);
  }
};

// @desc    Delete comment (owner or admin)
// @route   DELETE /api/comments/:commentId
exports.deleteComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.commentId);
    if (!comment) return res.status(404).json({ message: 'Comment not found' });

    if (comment.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    // Delete all replies recursively? For simplicity, we just delete them all
    await Comment.deleteMany({ parentComment: comment._id });
    await comment.remove();

    await Video.findByIdAndUpdate(comment.video, { $inc: { commentsCount: -1 } });

    res.json({ message: 'Comment and its replies deleted' });
  } catch (err) {
    next(err);
  }
};