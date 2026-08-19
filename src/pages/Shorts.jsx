import { Play } from "lucide-react"

const shorts = [
  {
    id: 1,
    title: "React tip you should know",
    views: "2.4M",
    thumbnail: "https://picsum.photos/seed/short1/400/700",
  },
  {
    id: 2,
    title: "JavaScript in 30 seconds",
    views: "980K",
    thumbnail: "https://picsum.photos/seed/short2/400/700",
  },
  {
    id: 3,
    title: "One VS Code trick",
    views: "1.1M",
    thumbnail: "https://picsum.photos/seed/short3/400/700",
  },
  {
    id: 4,
    title: "Learn Git faster",
    views: "540K",
    thumbnail: "https://picsum.photos/seed/short4/400/700",
  },
]

function Shorts() {
  return (
    <div>

      <h1 className="text-2xl font-bold mb-6">
        Shorts
      </h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">

        {shorts.map((short) => (

          <div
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

              <h2 className="font-semibold">
                {short.title}
              </h2>

              <p className="text-sm mt-1">
                {short.views} views
              </p>

            </div>

            <div className="absolute top-3 right-3 bg-black/60 text-white p-2 rounded-full">
              <Play size={16} fill="white" />
            </div>

          </div>

        ))}

      </div>

    </div>
  )
}

export default Shorts