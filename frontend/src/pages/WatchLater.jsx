import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"

import VideoCard from "../components/VideoCard"
import { useAuth } from "../context/AuthContext"
import { getWatchLaterVideos } from "../services/videoService"
import { mapVideo } from "../services/helpers"

function WatchLater() {
  const navigate = useNavigate()
  const { isAuthenticated } = useAuth()

  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isAuthenticated) {
      setLoading(false)
      return
    }

    let cancelled = false

    const fetchWatchLater = async () => {
      setLoading(true)

      try {
        const data = await getWatchLaterVideos()
        const mapped = (data.videos || []).map(mapVideo)

        if (!cancelled) {
          setVideos(mapped)
        }
      } catch (err) {
        console.error("Failed to load Watch later:", err)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    fetchWatchLater()

    return () => {
      cancelled = true
    }
  }, [isAuthenticated])

  return (
    <div className="max-w-5xl">

      <h1 className="text-2xl font-bold mb-6 text-gray-950 dark:text-gray-100">
        Watch later
      </h1>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-gray-900 dark:border-gray-100" />
        </div>
      ) : !isAuthenticated ? (
        <div className="text-center py-20">
          <p className="text-gray-500 dark:text-gray-400 text-lg">Sign in to see videos you save</p>
          <button
            onClick={() => navigate("/login")}
            className="mt-4 bg-red-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-red-700"
          >
            Sign in
          </button>
        </div>
      ) : videos.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-500 dark:text-gray-400 text-lg">No videos saved yet</p>
          <p className="text-gray-400 dark:text-gray-500 text-sm mt-2">
            Videos you save for later will appear here
          </p>
        </div>
      ) : (
        <div className="space-y-6">

          {videos.map((video) => (
            <VideoCard
              key={video.id}
              video={video}
            />
          ))}

        </div>
      )}

    </div>
  )
}

export default WatchLater
