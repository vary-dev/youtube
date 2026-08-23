import { MoreVertical } from "lucide-react";
import { Link } from "react-router-dom";

function VideoCard({ video }) {
  return (
    <article className="cursor-pointer group">
      {/* Thumbnail */}
      <Link to={`/watch/${video.id}`}>
        <div className="relative aspect-video rounded-xl overflow-hidden bg-gray-200">
          <img
            src={video.thumbnail}
            alt={video.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
        />

          {/* Duration */}
          <span className="absolute bottom-2 right-2 bg-black text-white text-xs px-1.5 py-0.5 rounded">
            {video.duration}
          </span>
        </div>
      </Link>

      {/* Video information */}
      <div className="flex gap-3 mt-3">
        {/* Channel avatar */}
        <img
          src={video.channelAvatar}
          alt={video.channel}
          className="w-10 h-10 rounded-full object-cover shrink-0"
        />

        {/* Text */}
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-base leading-5 line-clamp-2">
            {video.title}
          </h3>

          <Link
            to={`/channel/${video.channelId || "1"}`}
            className="text-sm text-gray-600 mt-1 hover:text-black hover:underline"
          >
            {video.channel}
          </Link>

          <p className="text-sm text-gray-600">
            {video.views} views • {video.uploaded}
          </p>
        </div>

        {/* More button */}
        <button className="self-start p-1 rounded-full hover:bg-gray-100">
          <MoreVertical size={20} />
        </button>
      </div>
    </article>
  );
}

export default VideoCard;
