import {
  ThumbsUp,
  ThumbsDown,
  Share2,
  Download,
  MoreHorizontal,
} from "lucide-react"

function VideoInfo({ video }) {
  return (
    <div className="mt-4">

      {/* Title */}
      <h1 className="text-xl md:text-2xl font-bold">
        {video.title}
      </h1>

      {/* Views */}
      <p className="text-sm text-gray-600 mt-2">
        {video.views} views • {video.uploaded}
      </p>

      {/* Channel + Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mt-5">

        {/* Channel */}
        <div className="flex items-center gap-3">

          <img
            src={video.channelAvatar}
            alt={video.channel}
            className="w-10 h-10 rounded-full"
          />

          <div>
            <p className="font-semibold">
              {video.channel}
            </p>

            <p className="text-sm text-gray-500">
              1.5M subscribers
            </p>
          </div>

          <button className="ml-2 bg-black text-white px-5 py-2 rounded-full font-medium hover:bg-gray-800">
            Subscribe
          </button>

        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">

          <button className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full hover:bg-gray-200">
            <ThumbsUp size={19} />
            <span>Like</span>
          </button>

          <button className="p-2 bg-gray-100 rounded-full hover:bg-gray-200">
            <ThumbsDown size={19} />
          </button>

          <button className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full hover:bg-gray-200">
            <Share2 size={19} />
            <span>Share</span>
          </button>

          <button className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full hover:bg-gray-200">
            <Download size={19} />
            <span>Download</span>
          </button>

          <button className="p-2 bg-gray-100 rounded-full hover:bg-gray-200">
            <MoreHorizontal size={20} />
          </button>

        </div>

      </div>

      {/* Description */}
      <div className="mt-5 bg-gray-100 rounded-xl p-4">

        <p className="font-semibold mb-2">
          Description
        </p>

        <p className="text-sm leading-6">
          Welcome to this complete tutorial. In this video,
          we explore everything you need to know and build
          a project from scratch.
        </p>

      </div>

    </div>
  )
}

export default VideoInfo