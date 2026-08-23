const mongoose = require('mongoose');

const videoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100,
  },
  description: {
    type: String,
    default: '',
  },
  thumbnail: {
    type: String,
    default: '',
  },
  videoUrl: {
    type: String,
    required: true,
  },
  sourceType: {
    type: String,
    enum: ['youtube', 'cloudinary'],
    default: 'youtube',
  },
  videoType: {
    type: String,
    enum: ['video', 'short'],
    default: 'video',
    index: true,
  },
  channel: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Channel',
    required: true,
  },
  uploader: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  duration: {
    type: Number,
    default: 0,
  },
  viewsCount: {
    type: Number,
    default: 0,
  },
  likesCount: {
    type: Number,
    default: 0,
  },
  commentsCount: {
    type: Number,
    default: 0,
  },
  category: {
    type: String,
    default: 'General',
  },
  tags: [String],
  isPublished: {
    type: Boolean,
    default: true,
  },
  uploadDate: {
    type: Date,
    default: Date.now,
  },
}, { timestamps: true });

// Indexes for performance
videoSchema.index({ channel: 1, createdAt: -1 });
videoSchema.index({ title: 'text', description: 'text' });
videoSchema.index({ viewsCount: -1 });
videoSchema.index({ likesCount: -1 });

module.exports = mongoose.model('Video', videoSchema);