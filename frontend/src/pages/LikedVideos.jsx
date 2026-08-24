import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"

import VideoCard from "../components/VideoCard"
import { useAuth } from "../context/AuthContext"
import { getLikedVideos } from "../services/videoService"
import { mapVideo } from "../services/helpers"

function LikedVideos() {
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

    const fetchLikedVideos = async () => {
      setLoading(true)

      try {
        const data = await getLikedVideos()
        const mapped = (data.videos || []).map(mapVideo)

        if (!cancelled) {
          setVideos(mapped)
        }
      } catch (err) {
        console.error("Failed to load liked videos:", err)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    fetchLikedVideos()

    return () => {
      cancelled = true
    }
  }, [isAuthenticated])

  return (
    <div className="max-w-5xl">

      <h1 className="text-2xl font-bold mb-6 text-gray-950 dark:text-gray-100">
        Liked videos
      </h1>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-gray-900 dark:border-gray-100" />
        </div>
      ) : !isAuthenticated ? (
        <div className="text-center py-20">
          <p className="text-gray-500 dark:text-gray-400 text-lg">Sign in to see videos you've liked</p>
          <button
            onClick={() => navigate("/login")}
            className="mt-4 bg-red-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-red-700"
          >
            Sign in
          </button>
        </div>
      ) : videos.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-500 dark:text-gray-400 text-lg">No liked videos yet</p>
          <p className="text-gray-400 dark:text-gray-500 text-sm mt-2">
            Videos you like will appear here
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

export default LikedVideos
