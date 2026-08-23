import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { uploadVideo } from '../api/videos';
import { useNavigate } from 'react-router-dom';

const UploadVideo = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('General');
  const [tags, setTags] = useState('');
  const [sourceType, setSourceType] = useState('youtube');
  const [videoType, setVideoType] = useState('video');
  const [videoUrl, setVideoUrl] = useState('');
  const [videoFile, setVideoFile] = useState(null);
  const [thumbnail, setThumbnail] = useState(null);
  const [loading, setLoading] = useState(false);

  // Categories list
  const categories = ['General', 'Music', 'Gaming', 'Education', 'Technology', 'Entertainment', 'Sports'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user?.channelId) {
      alert('You need to create a channel first.');
      return;
    }
    setLoading(true);
    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('category', category);
    formData.append('tags', tags);
    formData.append('sourceType', sourceType);
    formData.append('videoType', videoType);
    if (sourceType === 'youtube') {
      formData.append('videoUrl', videoUrl);
    } else if (sourceType === 'cloudinary' && videoFile) {
      formData.append('videoFile', videoFile);
    } else {
      alert('Please select a video file or provide a YouTube URL.');
      setLoading(false);
      return;
    }
    if (thumbnail) {
      formData.append('thumbnail', thumbnail);
    }

    try {
      await uploadVideo(formData);
      alert('Video uploaded successfully!');
      navigate('/videos');
    } catch (err) {
      alert(err.response?.data?.message || 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Upload Video</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-yt-light mb-1">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2 bg-yt-gray border border-yt-light/20 rounded focus:outline-none focus:ring-2 focus:ring-yt-red"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-yt-light mb-1">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="w-full px-4 py-2 bg-yt-gray border border-yt-light/20 rounded focus:outline-none focus:ring-2 focus:ring-yt-red"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-yt-light mb-1">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-2 bg-yt-gray border border-yt-light/20 rounded focus:outline-none focus:ring-2 focus:ring-yt-red"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-yt-light mb-1">Tags (comma separated)</label>
          <input
            type="text"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            placeholder="e.g. tutorial, coding, react"
            className="w-full px-4 py-2 bg-yt-gray border border-yt-light/20 rounded focus:outline-none focus:ring-2 focus:ring-yt-red"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-yt-light mb-1">Content Type</label>
          <div className="flex space-x-4">
            <label className="flex items-center space-x-2">
              <input type="radio" value="video" checked={videoType === 'video'} onChange={(e) => setVideoType(e.target.value)} />
              <span>Video</span>
            </label>
            <label className="flex items-center space-x-2">
              <input type="radio" value="short" checked={videoType === 'short'} onChange={(e) => setVideoType(e.target.value)} />
              <span>Short</span>
            </label>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-yt-light mb-1">Source Type</label>
          <div className="flex space-x-4">
            <label className="flex items-center space-x-2">
              <input
                type="radio"
                value="youtube"
                checked={sourceType === 'youtube'}
                onChange={(e) => setSourceType(e.target.value)}
              />
              <span>YouTube Link</span>
            </label>
            <label className="flex items-center space-x-2">
              <input
                type="radio"
                value="cloudinary"
                checked={sourceType === 'cloudinary'}
                onChange={(e) => setSourceType(e.target.value)}
              />
              <span>Upload Video File</span>
            </label>
          </div>
        </div>
        {sourceType === 'youtube' ? (
          <div>
            <label className="block text-sm font-medium text-yt-light mb-1">YouTube Video URL</label>
            <input
              type="url"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=..."
              className="w-full px-4 py-2 bg-yt-gray border border-yt-light/20 rounded focus:outline-none focus:ring-2 focus:ring-yt-red"
              required
            />
          </div>
        ) : (
          <div>
            <label className="block text-sm font-medium text-yt-light mb-1">Video File</label>
            <input
              type="file"
              accept="video/*"
              onChange={(e) => setVideoFile(e.target.files[0])}
              className="w-full text-sm text-yt-light file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-yt-red file:text-white hover:file:bg-red-700"
              required
            />
          </div>
        )}
        <div>
          <label className="block text-sm font-medium text-yt-light mb-1">Thumbnail (optional)</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setThumbnail(e.target.files[0])}
            className="w-full text-sm text-yt-light file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-yt-gray file:text-white hover:file:bg-yt-light"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="bg-yt-red hover:bg-red-700 text-white font-bold py-2 px-6 rounded transition disabled:opacity-50"
        >
          {loading ? 'Uploading...' : 'Upload Video'}
        </button>
      </form>
    </div>
  );
};

export default UploadVideo;