import VideoGrid from "../components/VideoGrid"
import videos from "../data/videos"

function Home() {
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

  return (
    <div>

      {/* Categories */}
      <div className="flex gap-3 overflow-x-auto pb-4 mb-6 scrollbar-hide">

        {categories.map((category, index) => (
          <button
            key={category}
            className={`px-4 py-2 rounded-lg whitespace-nowrap text-sm font-medium ${
              index === 0
                ? "bg-black text-white"
                : "bg-gray-100 hover:bg-gray-200"
            }`}
          >
            {category}
          </button>
        ))}

      </div>

      {/* Videos */}
      <VideoGrid videos={videos} />

    </div>
  )
}

export default Home