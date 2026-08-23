const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/auth');
const {
  getStats,
  getAllVideos,
  adminDeleteVideo,
  getUsers,
  updateUserRole,
} = require('../controllers/adminController');

router.use(protect, admin);

router.get('/stats', getStats);
router.get('/videos', getAllVideos);
router.delete('/videos/:id', adminDeleteVideo);
router.get('/users', getUsers);
router.put('/users/:id/role', updateUserRole);

module.exports = router;