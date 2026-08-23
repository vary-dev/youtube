import { useState, useEffect } from "react"
import { useSearchParams } from "react-router-dom"

import SearchResults from "../components/SearchResults"
import { searchVideos } from "../services/videoService"
import { mapVideo } from "../services/helpers"

function Search() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get("q") || ""

  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    const fetchResults = async () => {
      setLoading(true)

      try {
        const data = await searchVideos(query, { limit: 20 })
        const mapped = (data.videos || []).map(mapVideo)

        if (!cancelled) {
          setVideos(mapped)
        }
      } catch (err) {
        console.error("Search failed:", err)

        if (!cancelled) {
          setVideos([])
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    fetchResults()

    return () => {
      cancelled = true
    }
  }, [query])

  return (
    <div className="max-w-6xl mx-auto">

      <h1 className="text-2xl font-bold mb-6">
        {query
          ? `Search results for "${query}"`
          : "Search results"}
      </h1>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-gray-900" />
        </div>
      ) : (
        <SearchResults
          videos={videos}
          query={query}
        />
      )}

    </div>
  )
}

export default Search
