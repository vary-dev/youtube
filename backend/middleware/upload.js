const multer = require('multer');

// Memory storage for all files
const storage = multer.memoryStorage();

// File filter for images
const imageFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Only image files are allowed'), false);
  }
};

// File filter for videos
const videoFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('video/')) {
    cb(null, true);
  } else {
    cb(new Error('Only video files are allowed'), false);
  }
};

// Combined filter for video upload fields (videoFile + thumbnail)
const videoUploadFilter = (req, file, cb) => {
  if (file.fieldname === 'videoFile' && file.mimetype.startsWith('video/')) {
    cb(null, true);
  } else if (file.fieldname === 'thumbnail' && file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error(`Invalid file type for ${file.fieldname}: ${file.mimetype}`), false);
  }
};

// Upload middleware for single image
const uploadImage = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: imageFilter,
});

// Upload middleware for video
const uploadVideo = multer({
  storage,
  limits: { fileSize: 100 * 1024 * 1024 }, // 100MB
  fileFilter: videoFilter,
});

// Upload middleware for video with optional thumbnail
const uploadVideoWithThumbnail = multer({
  storage,
  limits: { fileSize: 100 * 1024 * 1024 }, // 100MB max (video)
  fileFilter: videoUploadFilter,
});

module.exports = { uploadImage, uploadVideo, uploadVideoWithThumbnail };