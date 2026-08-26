import { useState, useEffect } from "react"
import { useParams } from "react-router-dom"

import VideoPlayer from "../components/VideoPlayer"
import VideoInfo from "../components/VideoInfo"
import Comments from "../components/Comments"
import VideoCard from "../components/VideoCard"
import { getVideoById, getVideos } from "../services/videoService"
import { mapVideo, extractVideoId } from "../services/helpers"
import { joinVideo, leaveVideo, getSocket } from "../services/socket"

function Watch() {
  const { id: rawParam } = useParams()
  // URL looks like /watch/some-video-title-<mongoId> — pull the real id back out
  const id = extractVideoId(rawParam)

  const [video, setVideo] = useState(null)
  const [recommended, setRecommended] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    let cancelled = false

    const fetchData = async () => {
      setLoading(true)
      setError("")

      try {
        // Fetch the main video
        const videoData = await getVideoById(id)
        const mapped = mapVideo(videoData)

        if (!cancelled) {
          setVideo(mapped)
        }

        // Join socket room for real-time updates
        joinVideo(id)

        // Fetch recommended videos (other videos from the API)
        try {
          const recData = await getVideos({ limit: 10 })
          const recMapped = (recData.videos || [])
            .filter((v) => v._id !== id)
            .map(mapVideo)

          if (!cancelled) {
            setRecommended(recMapped)
          }
        } catch {
          // Recommended is non-critical
          if (!cancelled) setRecommended([])
        }
      } catch (err) {
        console.error("Failed to load video:", err)

        if (!cancelled) {
          setError("Video not found or failed to load")
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    fetchData()

    // Listen for real-time updates
    const socket = getSocket()

    const handleViewUpdate = (data) => {
      if (data.videoId === id) {
        setVideo((prev) => prev ? { ...prev, viewsCount: data.viewsCount } : prev)
      }
    }

    const handleLikeUpdate = (data) => {
      if (data.videoId === id) {
        setVideo((prev) => prev ? { ...prev, likesCount: data.likesCount } : prev)
      }
    }

    socket.on("view-updated", handleViewUpdate)
    socket.on("like-updated", handleLikeUpdate)

    return () => {
      cancelled = true
      leaveVideo(id)
      socket.off("view-updated", handleViewUpdate)
      socket.off("like-updated", handleLikeUpdate)
    }
  }, [id])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-gray-900" />
      </div>
    )
  }

  if (error || !video) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <h1 className="text-2xl font-bold">
          {error || "Video not found"}
        </h1>
      </div>
    )
  }

  return (
    <div className="max-w-[1600px] mx-auto">

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_380px] gap-6">

        {/* Main video section */}
        <div>

          <VideoPlayer video={video} />

          <VideoInfo video={video} />

          <Comments videoId={id} />

        </div>

        {/* Recommended videos */}
        <aside>

          <h2 className="font-bold text-lg mb-4">
            Recommended
          </h2>

          {recommended.length === 0 ? (
            <p className="text-gray-500 text-sm">No recommendations yet</p>
          ) : (
            <div className="space-y-5">

              {recommended.map((item) => (

                <VideoCard
                  key={item.id}
                  video={item}
                />

              ))}

            </div>
          )}

        </aside>

      </div>

    </div>
  )
}

export default Watch
