import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Upload, Pencil, Trash2, ThumbsUp, MessageSquare, Film } from "lucide-react"
import { useAuth } from "../../context/AuthContext"
import { getMyVideos, deleteVideo } from "../api/studioApi"

function StudioContent() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(true)
  const [sortBy, setSortBy] = useState("newest")
  const [deleting, setDeleting] = useState(null)

  useEffect(() => {
    if (user?._id) {
      getMyVideos(user._id)
        .then((res) => setVideos(res.data))
        .catch((err) => console.error(err))
        .finally(() => setLoading(false))
    }
  }, [user])

  const sortedVideos = [...videos].sort((a, b) => {
    if (sortBy === "newest") return new Date(b.createdAt) - new Date(a.createdAt)
    if (sortBy === "oldest") return new Date(a.createdAt) - new Date(b.createdAt)
    if (sortBy === "popular") return (b.viewsCount || 0) - (a.viewsCount || 0)
    if (sortBy === "liked") return (b.likesCount || 0) - (a.likesCount || 0)
    return 0
  })

  const handleDelete = async (id) => {
    if (!window.confirm("Permanently delete this video?")) return
    setDeleting(id)
    try {
      await deleteVideo(id)
      setVideos((prev) => prev.filter((v) => v._id !== id))
    } catch (err) {
      alert(err.response?.data?.message || "Delete failed")
    } finally {
      setDeleting(null)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-[#3ea6ff] border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div>
      {/* Top bar */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-medium">Channel content</h2>
          <p className="text-sm text-[#aaa] mt-1">{videos.length} videos</p>
        </div>
        <div className="flex items-center gap-4">
          {/* Sort dropdown */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-[#272727] text-sm text-white border border-[#303030] rounded-lg px-3 py-2 outline-none focus:border-[#3ea6ff]"
          >
            <option value="newest">Date (newest)</option>
            <option value="oldest">Date (oldest)</option>
            <option value="popular">Most popular</option>
            <option value="liked">Most liked</option>
          </select>
          <button
            onClick={() => navigate("/studio/upload")}
            className="flex items-center gap-2 bg-[#3ea6ff] hover:bg-[#65b8ff] text-[#0f0f0f] font-medium px-5 py-2.5 rounded-full transition-colors"
          >
            <Upload size={16} />
            <span>Upload</span>
          </button>
        </div>
      </div>

      {/* Empty state */}
      {videos.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="w-24 h-24 rounded-full bg-[#272727] flex items-center justify-center mb-6">
            <Film size={48} className="text-[#3f3f3f]" />
          </div>
          <h3 className="text-lg font-medium mb-2">Upload your first video</h3>
          <p className="text-[#aaa] mb-8 max-w-md">
            Start sharing your content with the world. Upload a video file or paste a YouTube link.
          </p>
          <button
            onClick={() => navigate("/studio/upload")}
            className="bg-[#3ea6ff] hover:bg-[#65b8ff] text-[#0f0f0f] font-medium px-8 py-3 rounded-full transition-colors flex items-center gap-2"
          >
            <Upload size={18} /> Upload video
          </button>
        </div>
      ) : (
        /* Table */
        <div className="bg-[#1f1f1f] rounded-xl overflow-hidden">
          {/* Table header */}
          <div className="grid grid-cols-[1fr_100px_120px_80px_80px_80px_80px] gap-4 px-4 py-3 border-b border-[#303030] text-xs text-[#aaa] uppercase tracking-wide">
            <span>Video</span>
            <span className="text-center">Visibility</span>
            <span className="text-center">Date</span>
            <span className="text-center">Views</span>
            <span className="text-center">Likes</span>
            <span className="text-center">Comments</span>
            <span className="text-center">Actions</span>
          </div>

          {/* Table rows */}
          {sortedVideos.map((video) => (
            <div
              key={video._id}
              className="grid grid-cols-[1fr_100px_120px_80px_80px_80px_80px] gap-4 px-4 py-3 border-b border-[#303030]/50 hover:bg-[#272727] transition-colors items-center group"
            >
              {/* Video info */}
              <button
                onClick={() => navigate(`/studio/video/${video._id}`)}
                className="flex items-center gap-3 min-w-0 text-left"
              >
                <img
                  src={video.thumbnail || "https://picsum.photos/seed/default/160/90"}
                  alt={video.title}
                  className="w-[120px] h-[68px] rounded-lg object-cover shrink-0 bg-[#272727]"
                />
                <div className="min-w-0">
                  <p className="text-sm font-medium truncate hover:text-[#3ea6ff]">{video.title}</p>
                  <p className="text-xs text-[#aaa] mt-1 line-clamp-1">
                    {video.description || "No description"}
                  </p>
                </div>
              </button>

              {/* Visibility */}
              <div className="text-center">
                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    video.isPublished !== false
                      ? "bg-green-900/30 text-green-400"
                      : "bg-yellow-900/30 text-yellow-400"
                  }`}
                >
                  {video.isPublished !== false ? "Public" : "Draft"}
                </span>
              </div>

              {/* Date */}
              <p className="text-sm text-[#aaa] text-center">
                {new Date(video.uploadDate || video.createdAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>

              {/* Views */}
              <div className="text-center">
                <p className="text-sm">{(video.viewsCount || 0).toLocaleString()}</p>
              </div>

              {/* Likes */}
              <div className="text-center flex items-center justify-center gap-1">
                <ThumbsUp size={12} className="text-[#aaa]" />
                <span className="text-sm">{(video.likesCount || 0).toLocaleString()}</span>
              </div>

              {/* Comments */}
              <div className="text-center flex items-center justify-center gap-1">
                <MessageSquare size={12} className="text-[#aaa]" />
                <span className="text-sm">{(video.commentsCount || 0).toLocaleString()}</span>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-center gap-2">
                <button
                  onClick={() => navigate(`/studio/video/${video._id}`)}
                  className="p-2 rounded-full hover:bg-[#3f3f3f] transition-colors"
                  title="Edit"
                >
                  <Pencil size={16} className="text-[#aaa]" />
                </button>
                <button
                  onClick={() => handleDelete(video._id)}
                  disabled={deleting === video._id}
                  className="p-2 rounded-full hover:bg-red-900/30 transition-colors disabled:opacity-50"
                  title="Delete"
                >
                  <Trash2 size={16} className={deleting === video._id ? "text-red-400" : "text-[#aaa]"} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default StudioContent
