import { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { getUserVideos } from '../api/videos';
import { getChannel } from '../api/channels';
import VideoCard from '../components/VideoCard';
import { EyeIcon, VideoCameraIcon, UserGroupIcon } from '@heroicons/react/24/outline';

const Dashboard = () => {
  const { user } = useAuth();
  const [videos, setVideos] = useState([]);
  const [channel, setChannel] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const channelRes = await getChannel(user.channelId);
        setChannel(channelRes.data);
        const videosRes = await getUserVideos(user._id);
        setVideos(videosRes.data.slice(0, 6)); // show latest 6
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (user?.channelId) fetchData();
    else setLoading(false);
  }, [user]);

  if (loading) return <div className="text-center text-gray-400">Loading...</div>;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Dashboard</h2>
      {!user.channelId ? (
        <div className="bg-yt-gray p-8 rounded-lg text-center">
          <p className="text-lg mb-4">You don't have a channel yet.</p>
          <p className="text-sm text-yt-light">Create one to upload videos and manage your content.</p>
        </div>
      ) : (
        <>
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-yt-gray p-6 rounded-lg flex items-center space-x-4">
              <VideoCameraIcon className="w-8 h-8 text-yt-red" />
              <div>
                <p className="text-yt-light text-sm">Total Videos</p>
                <p className="text-2xl font-bold">{channel?.videosCount || 0}</p>
              </div>
            </div>
            <div className="bg-yt-gray p-6 rounded-lg flex items-center space-x-4">
              <EyeIcon className="w-8 h-8 text-yt-red" />
              <div>
                <p className="text-yt-light text-sm">Total Views</p>
                <p className="text-2xl font-bold">
                  {videos.reduce((sum, v) => sum + (v.viewsCount || 0), 0)}
                </p>
              </div>
            </div>
            <div className="bg-yt-gray p-6 rounded-lg flex items-center space-x-4">
              <UserGroupIcon className="w-8 h-8 text-yt-red" />
              <div>
                <p className="text-yt-light text-sm">Subscribers</p>
                <p className="text-2xl font-bold">{channel?.subscribersCount || 0}</p>
              </div>
            </div>
          </div>

          {/* Recent Videos */}
          <h3 className="text-xl font-semibold mb-4">Recent Videos</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {videos.length > 0 ? (
              videos.map((video) => <VideoCard key={video._id} video={video} />)
            ) : (
              <p className="text-yt-light col-span-full text-center">No videos uploaded yet.</p>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;