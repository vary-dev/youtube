const mongoose = require('mongoose');

const viewSchema = new mongoose.Schema({
  video: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Video',
    required: true,
  },
  // Logged-in viewer (set when the request has a valid auth token)
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null,
  },
  // Anonymous viewer fingerprint (hashed IP + user agent), used when there's no user
  anonId: {
    type: String,
    default: null,
  },
}, { timestamps: true });

// A logged-in user can only register one view per video
viewSchema.index(
  { video: 1, user: 1 },
  { unique: true, partialFilterExpression: { user: { $type: 'objectId' } } }
);

// An anonymous fingerprint can only register one view per video
viewSchema.index(
  { video: 1, anonId: 1 },
  { unique: true, partialFilterExpression: { anonId: { $type: 'string' } } }
);

module.exports = mongoose.model('View', viewSchema);