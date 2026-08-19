import { useParams } from "react-router-dom"

import videos from "../data/videos"
import VideoPlayer from "../components/VideoPlayer"
import VideoInfo from "../components/VideoInfo"
import Comments from "../components/Comments"
import VideoCard from "../components/VideoCard"

function Watch() {

  const { id } = useParams()

  const video = videos.find(
    (video) => video.id === id
  )

  if (!video) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <h1 className="text-2xl font-bold">
          Video not found
        </h1>
      </div>
    )
  }

  const recommendedVideos = videos.filter(
    (item) => item.id !== id
  )

  return (

    <div className="max-w-[1600px] mx-auto">

      <div className="grid grid-cols-1 xl:grid-cols-[1fr_380px] gap-6">

        {/* Main video section */}
        <div>

          <VideoPlayer video={video} />

          <VideoInfo video={video} />

          <Comments />

        </div>

        {/* Recommended videos */}
        <aside>

          <h2 className="font-bold text-lg mb-4">
            Recommended
          </h2>

          <div className="space-y-5">

            {recommendedVideos.map((item) => (

              <VideoCard
                key={item.id}
                video={item}
              />

            ))}

          </div>

        </aside>

      </div>

    </div>

  )
}

export default Watch