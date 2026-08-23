import { useEffect, useState } from 'react';
import { getStats, listAllVideos, adminDeleteVideo, getAdminUsers, updateUserRole } from '../api/admin';

const Admin = () => {
  const [stats, setStats] = useState({});
  const [videos, setVideos] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, videosRes, usersRes] = await Promise.all([
          getStats(),
          listAllVideos(),
          getAdminUsers(),
        ]);
        setStats(statsRes.data);
        setVideos(videosRes.data.videos || videosRes.data);
        setUsers(usersRes.data.users || usersRes.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleDeleteVideo = async (id) => {
    if (window.confirm('Delete this video?')) {
      try {
        await adminDeleteVideo(id);
        setVideos(videos.filter(v => v._id !== id));
      } catch (err) {
        alert(err.response?.data?.message || 'Delete failed');
      }
    }
  };

  if (loading) return <div className="text-center text-gray-400">Loading...</div>;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Admin Dashboard</h2>
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-yt-gray p-4 rounded-lg text-center">
          <p className="text-yt-light text-sm">Total Users</p>
          <p className="text-2xl font-bold">{stats.totalUsers || 0}</p>
        </div>
        <div className="bg-yt-gray p-4 rounded-lg text-center">
          <p className="text-yt-light text-sm">Total Videos</p>
          <p className="text-2xl font-bold">{stats.totalVideos || 0}</p>
        </div>
        <div className="bg-yt-gray p-4 rounded-lg text-center">
          <p className="text-yt-light text-sm">Total Comments</p>
          <p className="text-2xl font-bold">{stats.totalComments || 0}</p>
        </div>
        <div className="bg-yt-gray p-4 rounded-lg text-center">
          <p className="text-yt-light text-sm">Total Views</p>
          <p className="text-2xl font-bold">{stats.totalViews || 0}</p>
        </div>
      </div>

      {/* Videos List */}
      <h3 className="text-xl font-semibold mb-4">All Videos</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="border-b border-yt-gray">
            <tr>
              <th className="py-2">Title</th>
              <th>Channel</th>
              <th>Views</th>
              <th>Uploaded</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {(Array.isArray(videos) ? videos : []).map((video) => (
              <tr key={video._id} className="border-b border-yt-gray/50">
                <td className="py-2">{video.title}</td>
                <td>{video.channel?.name || 'Unknown'}</td>
                <td>{video.viewsCount || 0}</td>
                <td>{new Date(video.uploadDate || video.createdAt).toLocaleDateString()}</td>
                <td>
                  <button
                    onClick={() => handleDeleteVideo(video._id)}
                    className="text-red-500 hover:text-red-700 text-sm"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Users List */}
      <h3 className="text-xl font-semibold mb-4 mt-8">Users</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="border-b border-yt-gray">
            <tr>
              <th className="py-2">Username</th>
              <th>Email</th>
              <th>Role</th>
              <th>Channel</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {(Array.isArray(users) ? users : []).map((u) => (
              <tr key={u._id} className="border-b border-yt-gray/50">
                <td className="py-2">{u.username}</td>
                <td>{u.email}</td>
                <td>
                  <span className={`text-xs px-2 py-1 rounded ${
                    u.role === 'admin' ? 'bg-yt-red text-white' : 'bg-yt-gray text-yt-light'
                  }`}>
                    {u.role}
                  </span>
                </td>
                <td>{u.channelId?.name || 'None'}</td>
                <td>
                  <button
                    onClick={async () => {
                      const newRole = u.role === 'admin' ? 'user' : 'admin';
                      try {
                        await updateUserRole(u._id, newRole);
                        setUsers(prev => prev.map(x => x._id === u._id ? { ...x, role: newRole } : x));
                      } catch (err) {
                        alert('Failed to update role');
                      }
                    }}
                    className="text-blue-400 hover:text-blue-600 text-sm"
                  >
                    {u.role === 'admin' ? 'Make User' : 'Make Admin'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Admin;