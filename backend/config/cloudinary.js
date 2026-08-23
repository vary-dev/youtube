const cloudinary = require('cloudinary').v2;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Organized folder structure for all uploads
const FOLDERS = {
  VIDEOS: 'youtube-sim/videos',
  THUMBNAILS: 'youtube-sim/thumbnails',
  AVATARS: 'youtube-sim/avatars',
  BANNERS: 'youtube-sim/banners',
};

module.exports = cloudinary;
module.exports.FOLDERS = FOLDERS;