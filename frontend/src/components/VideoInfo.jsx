import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import {
  ThumbsUp,
  ThumbsDown,
  Share2,
  Download,
  MoreHorizontal,
} from "lucide-react"

import { useAuth } from "../context/AuthContext"
import { toggleVideoLike, getVideoLikeStatus, toggleSubscription, checkSubscription } from "../services/videoService"
import { formatViews, formatSubscribers } from "../services/helpers"
import { motion } from "framer-motion"

function VideoInfo({ video }) {
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()

  const [liked, setLiked] = useState(false)
  const [likesCount, setLikesCount] = useState(video.likesCount || 0)
  const [subscribed, setSubscribed] = useState(false)
  const [subscribersCount, setSubscribersCount] = useState(video.channelSubscribers || 0)

  // Fetch like and subscription status on mount
  useEffect(() => {
    if (!isAuthenticated) return

    const fetchStatus = async () => {
      try {
        const likeData = await getVideoLikeStatus(video.id)
        setLiked(likeData.liked)
        setLikesCount(likeData.likesCount)
      } catch {
        // Not critical
      }

      if (video.channelId) {
        try {
          const subData = await checkSubscription(video.channelId)
          setSubscribed(subData.subscribed)
        } catch {
          // Not critical
        }
      }
    }

    fetchStatus()
  }, [video.id, video.channelId, isAuthenticated])

  // Keep likesCount in sync with video prop
  useEffect(() => {
    setLikesCount(video.likesCount || 0)
  }, [video.likesCount])

  const handleLike = async () => {
    if (!isAuthenticated) {
      navigate("/login")
      return
    }

    try {
      const result = await toggleVideoLike(video.id)
      setLiked(result.liked)
      setLikesCount(result.likesCount)
    } catch (err) {
      console.error("Like failed:", err)
    }
  }

  const handleSubscribe = async () => {
    if (!isAuthenticated) {
      navigate("/login")
      return
    }

    if (!video.channelId) return

    try {
      const result = await toggleSubscription(video.channelId)
      setSubscribed(result.subscribed)
      setSubscribersCount(result.subscribersCount)
    } catch (err) {
      console.error("Subscribe failed:", err)
    }
  }

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href)
  }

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
              {formatSubscribers(subscribersCount)}
            </p>
          </div>

          <motion.button
            onClick={handleSubscribe}
            whileHover={{ scale: 1.04, boxShadow: "0 6px 18px rgba(0,0,0,.14)" }}
            whileTap={{ scale: 0.95 }}
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ type: "spring", stiffness: 300, duration: 0.25 }}
            className={`ml-2 px-5 py-2 rounded-full font-medium transition-colors ${
              subscribed
                ? "bg-gray-200 text-black hover:bg-gray-300 dark:bg-white/15 dark:text-white dark:hover:bg-white/25"
                : "bg-red-600 text-white hover:bg-red-700"
            }`}
          >
            {subscribed ? "Subscribed" : "Subscribe"}
          </motion.button>

        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">

          <button
            onClick={handleLike}
            className={`flex items-center gap-2 px-4 py-2 rounded-full ${
              liked ? "bg-blue-100 text-blue-600" : "bg-gray-100 hover:bg-gray-200"
            }`}
          >
            <ThumbsUp size={19} fill={liked ? "currentColor" : "none"} />
            <span>{formatViews(likesCount)}</span>
          </button>

          <button className="p-2 bg-gray-100 rounded-full hover:bg-gray-200">
            <ThumbsDown size={19} />
          </button>

          <button
            onClick={handleShare}
            className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full hover:bg-gray-200"
          >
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

        <p className="text-sm leading-6 whitespace-pre-wrap">
          {video.description || "No description available."}
        </p>

      </div>

    </div>
  )
}

export default VideoInfo
