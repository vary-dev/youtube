const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  toggleVideoLike,
  toggleCommentLike,
  getVideoLikeStatus,
  getLikedVideos,
} = require('../controllers/likeController');

router.get('/videos', protect, getLikedVideos);
router.post('/video/:videoId', protect, toggleVideoLike);
router.post('/comment/:commentId', protect, toggleCommentLike);
router.get('/video/:videoId/status', protect, getVideoLikeStatus);

module.exports = router;