const express = require('express');
const router = express.Router();
const { protect, optionalAuth } = require('../middleware/auth');
const { uploadVideoWithThumbnail } = require('../middleware/upload');
const {
  uploadVideo,
  getVideos,
  getCategories,
  getVideoById,
  updateVideo,
  deleteVideo,
  getTrending,
  searchVideos,
} = require('../controllers/videoController');

router.route('/')
  .get(getVideos)
  .post(protect, uploadVideoWithThumbnail.fields([
    { name: 'videoFile', maxCount: 1 },
    { name: 'thumbnail', maxCount: 1 }
  ]), uploadVideo);

router.get('/trending', getTrending);
router.get('/search', searchVideos);
router.get('/categories', getCategories);

router.route('/:id')
  .get(optionalAuth, getVideoById)
  .put(protect, updateVideo)
  .delete(protect, deleteVideo);

module.exports = router;