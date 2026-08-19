import VideoGrid from "../components/VideoGrid"
import videos from "../data/videos"

function Subscriptions() {
  return (
    <div>

      <h1 className="text-2xl font-bold mb-6">
        Subscriptions
      </h1>

      <div className="flex gap-4 overflow-x-auto mb-8">

        <button className="px-5 py-2 bg-black text-white rounded-full">
          All
        </button>

        <button className="px-5 py-2 bg-gray-100 rounded-full">
          Code Academy
        </button>

        <button className="px-5 py-2 bg-gray-100 rounded-full">
          Web Dev Simplified
        </button>

      </div>

      <VideoGrid videos={videos} />

    </div>
  )
}

export default Subscriptions