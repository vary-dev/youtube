const mongoose = require('mongoose');

const channelSchema = new mongoose.Schema({
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true, // one channel per user
  },
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  description: {
    type: String,
    default: '',
  },
  banner: {
    type: String,
    default: '',
  },
  subscribersCount: {
    type: Number,
    default: 0,
  },
  videosCount: {
    type: Number,
    default: 0,
  },
}, { timestamps: true });

module.exports = mongoose.model('Channel', channelSchema);