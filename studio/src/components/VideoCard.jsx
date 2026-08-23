import { Link } from 'react-router-dom';
import { EyeIcon, HandThumbUpIcon, ClockIcon } from '@heroicons/react/24/outline';

const VideoCard = ({ video }) => {
  return (
    <Link to={`/videos/${video._id}`} className="block">
      <div className="bg-yt-gray rounded-lg overflow-hidden shadow-lg transition transform hover:scale-[1.02]">
        <img src={video.thumbnail} alt={video.title} className="w-full h-40 object-cover" />
        <div className="p-4">
          <h3 className="font-semibold text-lg line-clamp-1">{video.title}</h3>
          <div className="flex items-center space-x-4 text-sm text-yt-light mt-2">
            <span className="flex items-center space-x-1">
              <EyeIcon className="w-4 h-4" />
              <span>{video.viewsCount || 0}</span>
            </span>
            <span className="flex items-center space-x-1">
              <HandThumbUpIcon className="w-4 h-4" />
              <span>{video.likesCount || 0}</span>
            </span>
            <span className="flex items-center space-x-1">
              <ClockIcon className="w-4 h-4" />
              <span>{new Date(video.uploadDate).toLocaleDateString()}</span>
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default VideoCard;