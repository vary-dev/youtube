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

const uploadBuffer = (buffer, options = {}) => new Promise((resolve, reject) => {
  const stream = cloudinary.uploader.upload_stream(options, (error, result) => {
    if (error) reject(error);
    else resolve(result);
  });

  stream.end(buffer);
});

module.exports = cloudinary;
module.exports.FOLDERS = FOLDERS;
module.exports.uploadBuffer = uploadBuffer;