import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"

import VideoGrid from "../components/VideoGrid"
import { useAuth } from "../context/AuthContext"
import { getUserSubscriptions, getVideos } from "../services/videoService"
import { mapVideo } from "../services/helpers"

function Subscriptions() {
  const navigate = useNavigate()
  const { user, isAuthenticated } = useAuth()

  const [subscriptions, setSubscriptions] = useState([])
  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedChannel, setSelectedChannel] = useState("All")

  useEffect(() => {
    if (!isAuthenticated || !user) {
      setLoading(false)
      return
    }

    let cancelled = false

    const fetchData = async () => {
      setLoading(true)

      try {
        // Fetch user's subscribed channels
        const subs = await getUserSubscriptions(user._id)
        if (!cancelled) {
          setSubscriptions(subs || [])
        }

        // Fetch videos from subscribed channels
        const videoParams = { limit: 30 }
        const data = await getVideos(videoParams)
        const allVideos = (data.videos || []).map(mapVideo)

        // Filter to only show videos from subscribed channels
        const subChannelIds = (subs || []).map((s) => s.channel?._id).filter(Boolean)
        const filtered = allVideos.filter((v) => subChannelIds.includes(v.channelId))

        if (!cancelled) {
          setVideos(filtered)
        }
      } catch (err) {
        console.error("Failed to load subscriptions:", err)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    fetchData()

    return () => {
      cancelled = true
    }
  }, [isAuthenticated, user])

  if (!isAuthenticated) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl font-bold mb-4 text-gray-950 dark:text-gray-100">Subscriptions</h1>
        <p className="text-gray-500 dark:text-gray-400 mb-6">Sign in to see your subscriptions</p>
        <button
          onClick={() => navigate("/login")}
          className="bg-red-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-red-700"
        >
          Sign in
        </button>
      </div>
    )
  }

  const displayVideos = selectedChannel === "All"
    ? videos
    : videos.filter((v) => v.channel === selectedChannel)

  return (
    <div>

      <h1 className="text-2xl font-bold mb-6 text-gray-950 dark:text-gray-100">
        Subscriptions
      </h1>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-gray-900 dark:border-gray-100" />
        </div>
      ) : (
        <>
          {/* Channel filter pills */}
          <div className="flex gap-4 overflow-x-auto mb-8">
            <button
              onClick={() => setSelectedChannel("All")}
              className={`px-5 py-2 rounded-full whitespace-nowrap ${
                selectedChannel === "All"
                  ? "bg-black text-white dark:bg-white dark:text-black"
                  : "bg-gray-100 hover:bg-gray-200 dark:bg-white/10 dark:hover:bg-white/15 dark:text-gray-100"
              }`}
            >
              All
            </button>

            {subscriptions.map((sub) => (
              <button
                key={sub.channel?._id}
                onClick={() => setSelectedChannel(sub.channel?.name)}
                className={`px-5 py-2 rounded-full whitespace-nowrap ${
                  selectedChannel === sub.channel?.name
                    ? "bg-black text-white dark:bg-white dark:text-black"
                    : "bg-gray-100 hover:bg-gray-200 dark:bg-white/10 dark:hover:bg-white/15 dark:text-gray-100"
                }`}
              >
                {sub.channel?.name}
              </button>
            ))}
          </div>

          {displayVideos.length > 0 ? (
            <VideoGrid videos={displayVideos} />
          ) : subscriptions.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-500 dark:text-gray-400 text-lg">No subscriptions yet</p>
              <p className="text-gray-400 dark:text-gray-500 text-sm mt-2">
                Subscribe to channels to see their videos here
              </p>
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-gray-500 dark:text-gray-400">No videos from this channel yet</p>
            </div>
          )}
        </>
      )}

    </div>
  )
}

export default Subscriptions
