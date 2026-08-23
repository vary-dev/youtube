const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { uploadImage } = require('../middleware/upload');
const {
  createChannel,
  getChannel,
  updateChannel,
  uploadBanner,
} = require('../controllers/channelController');

router.route('/')
  .post(protect, createChannel);

router.route('/:id')
  .get(getChannel)
  .put(protect, updateChannel);

router.post('/:id/banner', protect, uploadImage.single('banner'), uploadBanner);

module.exports = router;