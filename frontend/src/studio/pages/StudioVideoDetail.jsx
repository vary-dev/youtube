import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { ArrowLeft, Trash2, Eye, ThumbsUp, MessageSquare, Calendar, Clock, Save } from "lucide-react"
import { getVideo, updateVideo, deleteVideo, getComments, deleteComment } from "../api/studioApi"

const CATEGORIES = [
  "General", "Music", "Gaming", "Education", "Technology",
  "Entertainment", "Sports", "News", "Comedy", "Film",
]

function StudioVideoDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [video, setVideo] = useState(null)
  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState(false)

  // Form state
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [category, setCategory] = useState("General")
  const [tags, setTags] = useState("")
  const [dirty, setDirty] = useState(false)
  const [successMsg, setSuccessMsg] = useState("")
  const [error, setError] = useState("")

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [videoRes, commentsRes] = await Promise.all([
          getVideo(id),
          getComments(id),
        ])
        const v = videoRes.data
        setVideo(v)
        setTitle(v.title)
        setDescription(v.description || "")
        setCategory(v.category || "General")
        setTags(v.tags?.join(", ") || "")
        setComments(commentsRes.data.comments || commentsRes.data || [])
      } catch (err) {
        console.error(err)
        setError("Failed to load video")
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [id])

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError("")
    setSuccessMsg("")
    try {
      await updateVideo(id, {
        title,
        description,
        category,
        tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
      })
      setDirty(false)
      setSuccessMsg("Changes saved")
      setTimeout(() => setSuccessMsg(""), 3000)
    } catch (err) {
      setError(err.response?.data?.message || "Update failed")
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!window.confirm("Permanently delete this video? This action cannot be undone.")) return
    setDeleting(true)
    try {
      await deleteVideo(id)
      navigate("/studio/content")
    } catch (err) {
      setError(err.response?.data?.message || "Delete failed")
      setDeleting(false)
    }
  }

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm("Delete this comment?")) return
    try {
      await deleteComment(commentId)
      setComments((prev) => prev.filter((c) => c._id !== commentId))
    } catch (err) {
      alert("Failed to delete comment")
    }
  }

  const markDirty = () => {
    if (!dirty) setDirty(true)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-[#3ea6ff] border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!video) {
    return (
      <div className="text-center py-20">
        <p className="text-[#aaa]">Video not found</p>
        <button
          onClick={() => navigate("/studio/content")}
          className="text-[#3ea6ff] text-sm mt-4 hover:underline"
        >
          Back to content
        </button>
      </div>
    )
  }

  const embedUrl = video.sourceType === "youtube"
    ? video.videoUrl?.replace("watch?v=", "embed/").replace("youtu.be/", "www.youtube.com/embed/")
    : null

  return (
    <div>
      {/* Top bar */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => navigate("/studio/content")}
          className="flex items-center gap-2 text-sm text-[#aaa] hover:text-white transition-colors"
        >
          <ArrowLeft size={16} /> Back to content
        </button>
        <div className="flex items-center gap-3">
          {successMsg && (
            <span className="text-sm text-green-400">{successMsg}</span>
          )}
          {dirty && (
            <span className="text-xs text-[#aaa] bg-[#272727] px-3 py-1 rounded-full">Unsaved changes</span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Left — Edit form */}
        <form onSubmit={handleSave} className="lg:col-span-3 space-y-5">
          <div>
            <label className="block text-sm text-[#aaa] mb-1.5">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => { setTitle(e.target.value); markDirty() }}
              maxLength={100}
              className="w-full bg-[#121212] border border-[#303030] rounded-lg px-4 py-3 text-sm text-white outline-none focus:border-[#3ea6ff]"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-[#aaa] mb-1.5">Description</label>
            <textarea
              value={description}
              onChange={(e) => { setDescription(e.target.value); markDirty() }}
              rows={5}
              className="w-full bg-[#121212] border border-[#303030] rounded-lg px-4 py-3 text-sm text-white outline-none focus:border-[#3ea6ff] resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-[#aaa] mb-1.5">Category</label>
              <select
                value={category}
                onChange={(e) => { setCategory(e.target.value); markDirty() }}
                className="w-full bg-[#121212] border border-[#303030] rounded-lg px-4 py-3 text-sm text-white outline-none focus:border-[#3ea6ff]"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm text-[#aaa] mb-1.5">Tags</label>
              <input
                type="text"
                value={tags}
                onChange={(e) => { setTags(e.target.value); markDirty() }}
                className="w-full bg-[#121212] border border-[#303030] rounded-lg px-4 py-3 text-sm text-white outline-none focus:border-[#3ea6ff]"
                placeholder="comma, separated, tags"
              />
            </div>
          </div>

          {error && (
            <div className="text-red-400 text-sm bg-red-900/20 px-4 py-3 rounded-lg">{error}</div>
          )}

          {/* Action buttons */}
          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={saving || !dirty}
              className="flex items-center gap-2 bg-[#3ea6ff] hover:bg-[#65b8ff] disabled:bg-[#3f3f3f] disabled:text-[#717171] text-[#0f0f0f] font-medium px-6 py-2.5 rounded-full transition-colors"
            >
              <Save size={16} /> {saving ? "Saving..." : "Save"}
            </button>
            <button
              type="button"
              onClick={handleDelete}
              disabled={deleting}
              className="flex items-center gap-2 bg-[#272727] hover:bg-red-900/30 text-[#aaa] hover:text-red-400 px-6 py-2.5 rounded-full transition-colors"
            >
              <Trash2 size={16} /> {deleting ? "Deleting..." : "Delete"}
            </button>
          </div>
        </form>

        {/* Right — Preview + Stats */}
        <div className="lg:col-span-2 space-y-5">
          {/* Video preview */}
          <div className="bg-[#1f1f1f] rounded-xl overflow-hidden">
            {embedUrl ? (
              <iframe
                src={embedUrl}
                className="w-full aspect-video"
                allowFullScreen
                title={video.title}
              />
            ) : (
              <video
                src={video.videoUrl}
                controls
                className="w-full aspect-video bg-black"
              />
            )}
          </div>

          {/* Video info */}
          <div className="bg-[#1f1f1f] rounded-xl p-4">
            <p className="text-sm font-medium mb-3 truncate">{video.title}</p>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-2 text-[#aaa]">
                <Eye size={14} /> {(video.viewsCount || 0).toLocaleString()} views
              </div>
              <div className="flex items-center gap-2 text-[#aaa]">
                <ThumbsUp size={14} /> {(video.likesCount || 0).toLocaleString()} likes
              </div>
              <div className="flex items-center gap-2 text-[#aaa]">
                <MessageSquare size={14} /> {(video.commentsCount || 0).toLocaleString()} comments
              </div>
              <div className="flex items-center gap-2 text-[#aaa]">
                <Calendar size={14} />{" "}
                {new Date(video.uploadDate || video.createdAt).toLocaleDateString()}
              </div>
            </div>
            {video.duration > 0 && (
              <div className="flex items-center gap-2 text-[#aaa] text-sm mt-3">
                <Clock size={14} /> {Math.floor(video.duration / 60)}:{String(video.duration % 60).padStart(2, "0")}
              </div>
            )}
          </div>

          {/* Thumbnail preview */}
          {video.thumbnail && (
            <div className="bg-[#1f1f1f] rounded-xl p-4">
              <p className="text-xs text-[#aaa] mb-2">Thumbnail</p>
              <img
                src={video.thumbnail}
                alt="Thumbnail"
                className="w-full rounded-lg object-cover aspect-video"
              />
            </div>
          )}
        </div>
      </div>

      {/* Comments section */}
      <div className="mt-8">
        <h3 className="text-base font-medium mb-4">
          Comments ({comments.length})
        </h3>
        {comments.length === 0 ? (
          <p className="text-sm text-[#aaa] bg-[#1f1f1f] rounded-xl p-6 text-center">
            No comments yet
          </p>
        ) : (
          <div className="bg-[#1f1f1f] rounded-xl divide-y divide-[#303030]">
            {comments.map((comment) => (
              <div key={comment._id} className="flex items-start gap-3 p-4 hover:bg-[#272727] transition-colors">
                <div className="w-8 h-8 rounded-full bg-[#3f3f3f] flex items-center justify-center text-xs font-bold shrink-0">
                  {comment.user?.username?.charAt(0)?.toUpperCase() || "?"}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium">{comment.user?.username || "Unknown"}</span>
                    <span className="text-xs text-[#717171]">
                      {new Date(comment.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-sm mt-1 text-[#e5e5e5]">{comment.text || comment.content}</p>
                </div>
                <button
                  onClick={() => handleDeleteComment(comment._id)}
                  className="p-1.5 rounded-full hover:bg-[#3f3f3f] transition-colors shrink-0"
                  title="Delete comment"
                >
                  <Trash2 size={14} className="text-[#aaa]" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default StudioVideoDetail
