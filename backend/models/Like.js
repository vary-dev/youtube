const mongoose = require('mongoose');

const likeSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  target: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    refPath: 'targetType',
  },
  targetType: {
    type: String,
    enum: ['Video', 'Comment'],
    required: true,
  },
}, { timestamps: true });

// Prevent duplicate likes
likeSchema.index({ user: 1, target: 1, targetType: 1 }, { unique: true });

module.exports = mongoose.model('Like', likeSchema);