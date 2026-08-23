import { useState, useEffect } from "react"
import { Play } from "lucide-react"
import { Link } from "react-router-dom"

import { getVideos } from "../services/videoService"
import { mapVideo } from "../services/helpers"

function Shorts() {
  const [shorts, setShorts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    const fetchShorts = async () => {
      setLoading(true)

      try {
        // Fetch videos - in a full implementation you'd filter by "Shorts" category or duration
        const data = await getVideos({ limit: 15, sort: "views" })
        const mapped = (data.videos || []).map(mapVideo)

        if (!cancelled) {
          setShorts(mapped)
        }
      } catch (err) {
        console.error("Failed to load shorts:", err)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    fetchShorts()

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div>

      <h1 className="text-2xl font-bold mb-6">
        Shorts
      </h1>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-gray-900" />
        </div>
      ) : shorts.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-500 text-lg">No Shorts available yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">

          {shorts.map((short) => (

            <Link
              to={`/watch/${short.id}`}
              key={short.id}
              className="relative aspect-[9/16] rounded-xl overflow-hidden cursor-pointer group"
            >

              <img
                src={short.thumbnail}
                alt={short.title}
                className="w-full h-full object-cover group-hover:scale-105 transition"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

              <div className="absolute bottom-0 p-4 text-white">

                <h2 className="font-semibold line-clamp-2">
                  {short.title}
                </h2>

                <p className="text-sm mt-1">
                  {short.views} views
                </p>

              </div>

              <div className="absolute top-3 right-3 bg-black/60 text-white p-2 rounded-full">
                <Play size={16} fill="white" />
              </div>

            </Link>

          ))}

        </div>
      )}

    </div>
  )
}

export default Shorts
