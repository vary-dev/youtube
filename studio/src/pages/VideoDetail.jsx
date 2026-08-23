import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getVideo, updateVideo, deleteVideo } from '../api/videos';

const VideoDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [video, setVideo] = useState(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [tags, setTags] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getVideo(id)
      .then((res) => {
        setVideo(res.data);
        setTitle(res.data.title);
        setDescription(res.data.description || '');
        setCategory(res.data.category || 'General');
        setTags(res.data.tags?.join(', ') || '');
      })
      .catch((err) => console.error(err));
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateVideo(id, {
        title,
        description,
        category,
        tags: tags.split(',').map(t => t.trim()).filter(Boolean),
      });
      alert('Video updated');
      navigate('/videos');
    } catch (err) {
      alert(err.response?.data?.message || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Delete this video permanently?')) {
      try {
        await deleteVideo(id);
        navigate('/videos');
      } catch (err) {
        alert(err.response?.data?.message || 'Delete failed');
      }
    }
  };

  if (!video) return <div className="text-center text-gray-400">Loading...</div>;

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Edit Video</h2>
      <form onSubmit={handleUpdate} className="space-y-6">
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
            rows={4}
            className="w-full px-4 py-2 bg-yt-gray border border-yt-light/20 rounded focus:outline-none focus:ring-2 focus:ring-yt-red"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-yt-light mb-1">Category</label>
          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-2 bg-yt-gray border border-yt-light/20 rounded focus:outline-none focus:ring-2 focus:ring-yt-red"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-yt-light mb-1">Tags (comma separated)</label>
          <input
            type="text"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            className="w-full px-4 py-2 bg-yt-gray border border-yt-light/20 rounded focus:outline-none focus:ring-2 focus:ring-yt-red"
          />
        </div>
        <div className="flex space-x-4">
          <button
            type="submit"
            disabled={loading}
            className="bg-yt-red hover:bg-red-700 text-white font-bold py-2 px-6 rounded transition disabled:opacity-50"
          >
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
          <button
            type="button"
            onClick={handleDelete}
            className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-6 rounded transition"
          >
            Delete Video
          </button>
        </div>
      </form>
      <div className="mt-8">
        <h3 className="text-lg font-semibold mb-2">Preview</h3>
        <div className="bg-yt-gray p-4 rounded">
          {video.sourceType === 'youtube' ? (
            <iframe
              src={video.videoUrl.replace('watch?v=', 'embed/')}
              className="w-full aspect-video"
              allowFullScreen
            ></iframe>
          ) : (
            <video src={video.videoUrl} controls className="w-full aspect-video" />
          )}
        </div>
      </div>
    </div>
  );
};

export default VideoDetail;