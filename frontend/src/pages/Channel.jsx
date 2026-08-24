import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { Bell } from "lucide-react"
import { motion } from "framer-motion"

import VideoGrid from "../components/VideoGrid"
import { getChannel, getVideos, toggleSubscription, checkSubscription } from "../services/videoService"
import { mapVideo, formatSubscribers } from "../services/helpers"
import { useAuth } from "../context/AuthContext"
import { joinChannel, leaveChannel, getSocket } from "../services/socket"

function Channel() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()

  const [channel, setChannel] = useState(null)
  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(true)
  const [subscribed, setSubscribed] = useState(false)
  const [subscribersCount, setSubscribersCount] = useState(0)

  useEffect(() => {
    let cancelled = false

    const fetchChannel = async () => {
      setLoading(true)

      try {
        // Fetch channel data
        const channelData = await getChannel(id)

        if (cancelled) return

        setChannel(channelData)
        setSubscribersCount(channelData.subscribersCount || 0)

        // Join channel room for real-time updates
        joinChannel(id)

        // Check subscription status
        if (isAuthenticated) {
          try {
            const subData = await checkSubscription(id)
            if (!cancelled) setSubscribed(subData.subscribed)
          } catch {
            // Not critical
          }
        }

        // Fetch channel videos
        const videosData = await getVideos({ channel: id, limit: 20 })
        const mapped = (videosData.videos || []).map(mapVideo)

        if (!cancelled) {
          setVideos(mapped)
        }
      } catch (err) {
        console.error("Failed to load channel:", err)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    fetchChannel()

    // Listen for subscription updates
    const socket = getSocket()
    const handleSubUpdate = (data) => {
      if (data.channelId === id) {
        setSubscribersCount(data.subscribersCount)
      }
    }

    socket.on("subscription-updated", handleSubUpdate)

    return () => {
      cancelled = true
      leaveChannel(id)
      socket.off("subscription-updated", handleSubUpdate)
    }
  }, [id, isAuthenticated])

  const handleSubscribe = async () => {
    if (!isAuthenticated) {
      navigate("/login")
      return
    }

    try {
      const result = await toggleSubscription(id)
      setSubscribed(result.subscribed)
      setSubscribersCount(result.subscribersCount)
    } catch (err) {
      console.error("Subscribe failed:", err)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-gray-900 dark:border-gray-100" />
      </div>
    )
  }

  if (!channel) {
    return <h1 className="text-2xl font-bold text-gray-950 dark:text-gray-100">Channel not found</h1>
  }

  return (
    <div className="max-w-7xl mx-auto">

      {/* Banner */}
      <div className="h-48 md:h-64 rounded-xl overflow-hidden bg-gray-200 dark:bg-white/10">
        {channel.banner ? (
          <img
            src={channel.banner}
            alt=""
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-r from-red-500 to-blue-500" />
        )}
      </div>

      {/* Channel information */}
      <div className="flex flex-col md:flex-row md:items-center gap-5 py-6">

        <img
          src={channel.owner?.avatar || "https://i.pravatar.cc/200"}
          alt={channel.name}
          className="w-24 h-24 rounded-full object-cover"
        />

        <div className="flex-1">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-950 dark:text-gray-100">
            {channel.name}
          </h1>

          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            @{channel.name.toLowerCase().replace(/\s/g, "")} • {formatSubscribers(subscribersCount)}
          </p>

          {channel.description && (
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
              {channel.description}
            </p>
          )}
        </div>

        <motion.button
          onClick={handleSubscribe}
          whileHover={{ scale: 1.04, boxShadow: "0 6px 18px rgba(0,0,0,.14)" }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 300 }}
          className={`px-6 py-3 rounded-full font-semibold ${
            subscribed
              ? "bg-gray-200 text-black hover:bg-gray-300 dark:bg-white/15 dark:text-white dark:hover:bg-white/25"
              : "bg-red-600 text-white hover:bg-red-700"
          }`}
        >
          {subscribed ? "Subscribed" : "Subscribe"}
        </motion.button>

        <button className="p-3 bg-gray-100 dark:bg-white/10 dark:text-gray-100 rounded-full">
          <Bell size={20} />
        </button>

      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 dark:border-white/10 flex gap-8 mb-6">

        <button className="py-4 border-b-2 border-black dark:border-white font-semibold text-gray-950 dark:text-gray-100">
          Home
        </button>

        <button className="py-4 text-gray-600 dark:text-gray-400">
          Videos
        </button>

        <button className="py-4 text-gray-600 dark:text-gray-400">
          Shorts
        </button>

        <button className="py-4 text-gray-600 dark:text-gray-400">
          Playlists
        </button>

      </div>

      {/* Videos */}
      <h2 className="text-xl font-bold mb-5 text-gray-950 dark:text-gray-100">
        Videos
      </h2>

      {videos.length > 0 ? (
        <VideoGrid videos={videos} />
      ) : (
        <p className="text-gray-500 dark:text-gray-400">
          This channel has no videos yet.
        </p>
      )}

    </div>
  )
}

export default Channel
