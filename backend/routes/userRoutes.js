const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  getUserProfile,
  updateUserProfile,
  uploadAvatar,
  getUserVideos,
  getUserChannels,
} = require('../controllers/userController');
const { uploadImage } = require('../middleware/upload');

router.get('/:id', getUserProfile);
router.put('/me', protect, updateUserProfile);
router.post('/me/avatar', protect, uploadImage.single('avatar'), uploadAvatar);
router.get('/:id/videos', getUserVideos);
router.get('/:id/channels', getUserChannels); // if user has multiple? but we have one per user

module.exports = router;