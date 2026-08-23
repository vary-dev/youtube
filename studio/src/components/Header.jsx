import { useAuth } from '../hooks/useAuth';

const Header = () => {
  const { user } = useAuth();
  return (
    <header className="h-16 bg-yt-dark border-b border-yt-gray flex items-center justify-between px-6">
      <div className="flex items-center space-x-4">
        <h1 className="text-xl font-semibold">YouTube Studio</h1>
      </div>
      <div className="flex items-center space-x-4">
        <span className="text-sm text-yt-light">{user?.username}</span>
        <img
          src={user?.avatar || 'https://ui-avatars.com/api/?name=' + user?.username}
          alt="avatar"
          className="w-8 h-8 rounded-full"
        />
      </div>
    </header>
  );
};

export default Header;