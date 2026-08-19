import { useParams, Link } from "react-router-dom"
import { Bell } from "lucide-react"

import channels from "../data/channels"
import videos from "../data/videos"
import VideoGrid from "../components/VideoGrid"

function Channel() {
  const { id } = useParams()

  const channel = channels.find((item) => item.id === id)

  if (!channel) {
    return <h1 className="text-2xl font-bold">Channel not found</h1>
  }

  const channelVideos = videos.filter(
    (video) => video.channel === channel.name
  )

  return (
    <div className="max-w-7xl mx-auto">

      {/* Banner */}
      <div className="h-48 md:h-64 rounded-xl overflow-hidden">
        <img
          src={channel.banner}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      {/* Channel information */}
      <div className="flex flex-col md:flex-row md:items-center gap-5 py-6">

        <img
          src={channel.avatar}
          alt={channel.name}
          className="w-24 h-24 rounded-full"
        />

        <div className="flex-1">
          <h1 className="text-2xl md:text-3xl font-bold">
            {channel.name}
          </h1>

          <p className="text-sm text-gray-600 mt-1">
            {channel.username} • {channel.subscribers}
          </p>

          <p className="text-sm text-gray-600 mt-2">
            {channel.description}
          </p>
        </div>

        <button className="bg-black text-white px-6 py-3 rounded-full font-semibold">
          Subscribe
        </button>

        <button className="p-3 bg-gray-100 rounded-full">
          <Bell size={20} />
        </button>

      </div>

      {/* Tabs */}
      <div className="border-b flex gap-8 mb-6">

        <button className="py-4 border-b-2 border-black font-semibold">
          Home
        </button>

        <button className="py-4 text-gray-600">
          Videos
        </button>

        <button className="py-4 text-gray-600">
          Shorts
        </button>

        <button className="py-4 text-gray-600">
          Playlists
        </button>

      </div>

      {/* Videos */}
      <h2 className="text-xl font-bold mb-5">
        Videos
      </h2>

      {channelVideos.length > 0 ? (
        <VideoGrid videos={channelVideos} />
      ) : (
        <p className="text-gray-500">
          This channel has no videos yet.
        </p>
      )}

    </div>
  )
}

export default Channel