const Subscription = require('../models/Subscription');
const Channel = require('../models/Channel');

// @desc    Toggle subscription to a channel
// @route   POST /api/subscriptions/channel/:channelId
exports.toggleSubscription = async (req, res, next) => {
  try {
    const channelId = req.params.channelId;
    const userId = req.user.id;

    const channel = await Channel.findById(channelId);
    if (!channel) return res.status(404).json({ message: 'Channel not found' });

    if (channel.owner.toString() === userId) {
      return res.status(400).json({ message: 'You cannot subscribe to your own channel' });
    }

    const existing = await Subscription.findOne({ subscriber: userId, channel: channelId });

    if (existing) {
      await existing.remove();
      channel.subscribersCount = Math.max(0, channel.subscribersCount - 1);
      await channel.save();
      const io = req.app.get('io');
      io.to(`channel-${channelId}`).emit('subscription-updated', { channelId, subscribersCount: channel.subscribersCount });
      return res.json({ message: 'Unsubscribed', subscribersCount: channel.subscribersCount, subscribed: false });
    } else {
      const sub = new Subscription({ subscriber: userId, channel: channelId });
      await sub.save();
      channel.subscribersCount += 1;
      await channel.save();
      const io = req.app.get('io');
      io.to(`channel-${channelId}`).emit('subscription-updated', { channelId, subscribersCount: channel.subscribersCount });
      return res.json({ message: 'Subscribed', subscribersCount: channel.subscribersCount, subscribed: true });
    }
  } catch (err) {
    next(err);
  }
};

// @desc    Get user's subscribed channels
// @route   GET /api/subscriptions/user/:userId
exports.getUserSubscriptions = async (req, res, next) => {
  try {
    const userId = req.params.userId;
    const subscriptions = await Subscription.find({ subscriber: userId })
      .populate('channel', 'name banner owner description');
    res.json(subscriptions);
  } catch (err) {
    next(err);
  }
};

// @desc    Get subscribers of a channel
// @route   GET /api/subscriptions/channel/:channelId/subscribers
exports.getChannelSubscribers = async (req, res, next) => {
  try {
    const channelId = req.params.channelId;
    const subscribers = await Subscription.find({ channel: channelId })
      .populate('subscriber', 'username avatar');
    res.json(subscribers);
  } catch (err) {
    next(err);
  }
};

// @desc    Check if current user is subscribed to a channel
// @route   GET /api/subscriptions/check/:channelId
exports.checkSubscription = async (req, res, next) => {
  try {
    const channelId = req.params.channelId;
    const userId = req.user.id;
    const subscription = await Subscription.findOne({ subscriber: userId, channel: channelId });
    res.json({ subscribed: !!subscription });
  } catch (err) {
    next(err);
  }
};