import { useSearchParams } from "react-router-dom"
import { useMemo } from "react"

import videos from "../data/videos"
import SearchResults from "../components/SearchResults"

function Search() {
  const [searchParams] = useSearchParams()

  const query = searchParams.get("q") || ""

  const filteredVideos = useMemo(() => {
    if (!query.trim()) {
      return videos
    }

    const searchQuery = query.toLowerCase()

    return videos.filter((video) => {
      return (
        video.title.toLowerCase().includes(searchQuery) ||
        video.channel.toLowerCase().includes(searchQuery)
      )
    })
  }, [query])

  return (
    <div className="max-w-6xl mx-auto">

      <h1 className="text-2xl font-bold mb-6">
        {query
          ? `Search results for "${query}"`
          : "Search results"}
      </h1>

      <SearchResults
        videos={filteredVideos}
        query={query}
      />

    </div>
  )
}

export default Search