const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  toggleWatchLater,
  getWatchLaterStatus,
  getWatchLaterVideos,
} = require('../controllers/watchLaterController');

router.get('/', protect, getWatchLaterVideos);
router.post('/:videoId', protect, toggleWatchLater);
router.get('/:videoId/status', protect, getWatchLaterStatus);

module.exports = router;
