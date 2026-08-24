const mongoose = require('mongoose');

const watchLaterSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  video: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Video',
    required: true,
  },
}, { timestamps: true });

// Prevent the same video being saved twice for the same user
watchLaterSchema.index({ user: 1, video: 1 }, { unique: true });

module.exports = mongoose.model('WatchLater', watchLaterSchema);
