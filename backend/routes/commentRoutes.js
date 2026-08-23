const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  addComment,
  getComments,
  getCommentReplies,
  updateComment,
  deleteComment,
} = require('../controllers/commentController');

router.post('/', protect, addComment);
router.get('/video/:videoId', getComments);
router.get('/:commentId/replies', getCommentReplies);
router.put('/:commentId', protect, updateComment);
router.delete('/:commentId', protect, deleteComment);

module.exports = router;