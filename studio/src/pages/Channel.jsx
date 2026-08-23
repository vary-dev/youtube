import { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { getChannel, updateChannel, uploadBanner } from '../api/channels';
import { uploadAvatar } from '../api/users';
import { useNavigate } from 'react-router-dom';

const Channel = () => {
  const { user } = useAuth();
  const [channel, setChannel] = useState(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [bannerFile, setBannerFile] = useState(null);
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.channelId) {
      const channelId = typeof user.channelId === 'object' ? user.channelId._id : user.channelId;
      setAvatarPreview(user.avatar || '');
      getChannel(channelId)
        .then((res) => {
          setChannel(res.data);
          setName(res.data.name);
          setDescription(res.data.description || '');
        })
        .catch((err) => console.error(err));
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const channelId = typeof user.channelId === 'object' ? user.channelId._id : user.channelId;
      await updateChannel(channelId, { name, description });
      // Upload banner if selected
      if (bannerFile) {
        await uploadBanner(channelId, bannerFile);
      }
      if (avatarFile) {
        const response = await uploadAvatar(avatarFile);
        setAvatarPreview(response.data.avatar);
      }
      alert('Channel updated successfully');
      navigate('/dashboard');
    } catch (err) {
      alert(err.response?.data?.message || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  if (!channel) return <div className="text-center text-gray-400">Loading channel...</div>;

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Channel Settings</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-yt-light mb-1">Channel Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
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
          <label className="block text-sm font-medium text-yt-light mb-1">Channel Profile Photo</label>
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-full overflow-hidden bg-yt-gray border border-yt-light/20 flex-shrink-0">
              {avatarPreview ? (
                <img src={avatarPreview} alt="Channel profile" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-2xl font-bold text-yt-light">
                  {name.charAt(0).toUpperCase()}
                </div>
              )}
            </div>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files[0];
                if (file) {
                  setAvatarFile(file);
                  setAvatarPreview(URL.createObjectURL(file));
                }
              }}
              className="w-full text-sm text-yt-light file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-yt-red file:text-white hover:file:bg-red-700"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-yt-light mb-1">Banner Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setBannerFile(e.target.files[0])}
            className="w-full text-sm text-yt-light file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-yt-red file:text-white hover:file:bg-red-700"
          />
          {channel.banner && (
            <img src={channel.banner} alt="banner" className="mt-2 w-full h-32 object-cover rounded" />
          )}
        </div>
        <button
          type="submit"
          disabled={loading}
          className="bg-yt-red hover:bg-red-700 text-white font-bold py-2 px-6 rounded transition disabled:opacity-50"
        >
          {loading ? 'Saving...' : 'Save Changes'}
        </button>
      </form>
    </div>
  );
};

export default Channel;