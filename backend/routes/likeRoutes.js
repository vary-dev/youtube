const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  toggleVideoLike,
  toggleCommentLike,
  getVideoLikeStatus,
} = require('../controllers/likeController');

router.post('/video/:videoId', protect, toggleVideoLike);
router.post('/comment/:commentId', protect, toggleCommentLike);
router.get('/video/:videoId/status', protect, getVideoLikeStatus);

module.exports = router;