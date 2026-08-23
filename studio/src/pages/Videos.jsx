import { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { getUserVideos, deleteVideo } from '../api/videos';
import VideoCard from '../components/VideoCard';
import { TrashIcon, PencilIcon } from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';

const Videos = () => {
  const { user } = useAuth();
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?._id) {
      getUserVideos(user._id)
        .then((res) => setVideos(res.data))
        .catch((err) => console.error(err))
        .finally(() => setLoading(false));
    }
  }, [user]);

  const handleDelete = async (id) => {
    if (window.confirm('Delete this video?')) {
      try {
        await deleteVideo(id);
        setVideos(videos.filter((v) => v._id !== id));
      } catch (err) {
        alert(err.response?.data?.message || 'Delete failed');
      }
    }
  };

  if (loading) return <div className="text-center text-gray-400">Loading...</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">My Videos</h2>
        <Link to="/upload" className="bg-yt-red hover:bg-red-700 text-white font-bold py-2 px-4 rounded transition">
          Upload New
        </Link>
      </div>
      {videos.length === 0 ? (
        <p className="text-center text-yt-light">No videos uploaded yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {videos.map((video) => (
            <div key={video._id} className="relative group">
              <VideoCard video={video} />
              <div className="absolute top-2 right-2 flex space-x-2 opacity-0 group-hover:opacity-100 transition">
                <Link
                  to={`/videos/${video._id}`}
                  className="p-1 bg-yt-dark rounded-full hover:bg-yt-gray"
                >
                  <PencilIcon className="w-5 h-5 text-yt-light" />
                </Link>
                <button
                  onClick={() => handleDelete(video._id)}
                  className="p-1 bg-yt-dark rounded-full hover:bg-red-700"
                >
                  <TrashIcon className="w-5 h-5 text-yt-light" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Videos;