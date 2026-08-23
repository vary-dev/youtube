const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  toggleSubscription,
  getUserSubscriptions,
  getChannelSubscribers,
  checkSubscription,
} = require('../controllers/subscriptionController');

router.post('/channel/:channelId', protect, toggleSubscription);
router.get('/user/:userId', getUserSubscriptions);
router.get('/channel/:channelId/subscribers', getChannelSubscribers);
router.get('/check/:channelId', protect, checkSubscription);

module.exports = router;