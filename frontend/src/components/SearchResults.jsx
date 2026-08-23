import VideoCard from "./VideoCard"

function SearchResults({ videos, query }) {
  if (videos.length === 0) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-xl font-semibold">
          No results found
        </h2>

        <p className="text-gray-500 mt-2">
          Try searching for something else.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {videos.map((video) => (
        <div
          key={video.id}
          className="max-w-4xl"
        >
          <VideoCard video={video} />
        </div>
      ))}
    </div>
  )
}

export default SearchResults