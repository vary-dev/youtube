import { NavLink } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import {
  HomeIcon, VideoCameraIcon, ArrowUpTrayIcon,
  UserCircleIcon, ChartBarIcon,
  ArrowLeftStartOnRectangleIcon
} from '@heroicons/react/24/outline';

const Sidebar = () => {
  const { user, logout } = useAuth();

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: HomeIcon },
    { path: '/videos', label: 'Videos', icon: VideoCameraIcon },
    { path: '/upload', label: 'Upload', icon: ArrowUpTrayIcon },
    { path: '/channel', label: 'Channel', icon: UserCircleIcon },
  ];
  if (user?.role === 'admin') {
    navItems.push({ path: '/admin', label: 'Admin', icon: ChartBarIcon });
  }

  return (
    <div className="w-64 bg-yt-dark h-full flex flex-col border-r border-yt-gray">
      <div className="p-4 flex items-center space-x-2 border-b border-yt-gray">
        <img src="/youtube-logo.svg" alt="YouTube" className="h-8" />
        <span className="text-xl font-bold">Studio</span>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map(({ path, label, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-4 py-2 rounded-lg transition ${
                isActive ? 'bg-yt-red text-white' : 'hover:bg-yt-gray text-yt-light'
              }`
            }
          >
            <Icon className="w-5 h-5" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="p-4 border-t border-yt-gray">
        <button
          onClick={logout}
          className="flex items-center space-x-3 px-4 py-2 w-full rounded-lg hover:bg-yt-gray text-yt-light transition"
        >
          <ArrowLeftStartOnRectangleIcon className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;