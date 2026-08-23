import { useState, useEffect } from "react"

import VideoGrid from "../components/VideoGrid"
import { getCategories, getVideos } from "../services/videoService"
import { mapVideo } from "../services/helpers"

function Home() {
  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [categories, setCategories] = useState([])
  const [categoriesLoading, setCategoriesLoading] = useState(true)
  const [categoryError, setCategoryError] = useState(false)

  useEffect(() => {
    getCategories()
      .then((data) => setCategories(["All", ...(data.categories || [])]))
      .catch(() => { setCategoryError(true); setCategories(["All"]) })
      .finally(() => setCategoriesLoading(false))
  }, [])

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
      <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide" aria-label="Video categories">
        {categoriesLoading ? [1, 2, 3, 4, 5].map((item) => <div key={item} className="h-9 w-20 shrink-0 rounded-lg bg-gray-100 dark:bg-white/10 animate-pulse" />) : <>
          {categoryError && <span className="text-xs text-gray-500 self-center mr-2">Categories unavailable</span>}

          {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-lg whitespace-nowrap text-sm font-medium transition-colors ${
              selectedCategory === category
                ? "bg-black text-white"
                : "bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20"
            }`}
          >
            {category}
          </button>
          ))}
        </>}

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
