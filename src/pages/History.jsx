import VideoCard from "../components/VideoCard"
import videos from "../data/videos"

function History() {
  return (
    <div className="max-w-5xl">

      <h1 className="text-2xl font-bold mb-6">
        Watch history
      </h1>

      <div className="space-y-6">

        {videos.slice(0, 5).map((video) => (
          <VideoCard
            key={video.id}
            video={video}
          />
        ))}

      </div>

    </div>
  )
}

export default History