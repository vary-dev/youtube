import { useState, useEffect } from "react"

import VideoGrid from "../components/VideoGrid"
import { getVideos } from "../services/videoService"
import { mapVideo } from "../services/helpers"

const categories = [
  "All",
  "Music",
  "Gaming",
  "Live",
  "News",
  "Sports",
  "Programming",
  "React",
  "JavaScript",
  "Podcasts",
]

function Home() {
  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState("All")

  useEffect(() => {
    let cancelled = false

    const fetchVideos = async () => {
      setLoading(true)

      try {
        const params = { limit: 20 }

        if (selectedCategory !== "All") {
          params.category = selectedCategory
        }

        const data = await getVideos(params)
        const mapped = (data.videos || []).map(mapVideo)

        if (!cancelled) {
          setVideos(mapped)
        }
      } catch (err) {
        console.error("Failed to fetch videos:", err)

        if (!cancelled) {
          setVideos([])
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    fetchVideos()

    return () => {
      cancelled = true
    }
  }, [selectedCategory])

  return (
    <div>

      {/* Categories */}
      <div className="flex gap-3 overflow-x-auto pb-4 mb-6 scrollbar-hide">

        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-lg whitespace-nowrap text-sm font-medium ${
              selectedCategory === category
                ? "bg-black text-white"
                : "bg-gray-100 hover:bg-gray-200"
            }`}
          >
            {category}
          </button>
        ))}

      </div>

      {/* Videos */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-gray-900" />
        </div>
      ) : videos.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-500 text-lg">No videos found</p>
          <p className="text-gray-400 text-sm mt-2">
            {selectedCategory !== "All"
              ? `Try a different category`
              : "Videos will appear here once uploaded"}
          </p>
        </div>
      ) : (
        <VideoGrid videos={videos} />
      )}

    </div>
  )
}

export default Home
