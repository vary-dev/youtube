import { useEffect, useState } from "react"
import { MessageSquare, Trash2, Film } from "lucide-react"
import { useAuth } from "../../context/AuthContext"
import { getMyVideos, getComments, deleteComment } from "../api/studioApi"

function StudioComments() {
  const { user } = useAuth()
  const [allComments, setAllComments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user?._id) return

    const fetchAllComments = async () => {
      try {
        const videosRes = await getMyVideos(user._id)
        const videos = videosRes.data || []

        const commentPromises = videos.map(async (video) => {
          try {
            const res = await getComments(video._id)
            const comments = res.data.comments || res.data || []
            return comments.map((c) => ({ ...c, videoTitle: video.title, videoId: video._id }))
          } catch {
            return []
          }
        })

        const results = await Promise.all(commentPromises)
        const flat = results.flat().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        setAllComments(flat)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchAllComments()
  }, [user])

  const handleDelete = async (commentId) => {
    if (!window.confirm("Delete this comment?")) return
    try {
      await deleteComment(commentId)
      setAllComments((prev) => prev.filter((c) => c._id !== commentId))
    } catch {
      alert("Failed to delete comment")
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
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-medium">Channel comments</h2>
          <p className="text-sm text-[#aaa] mt-1">{allComments.length} comments</p>
        </div>
      </div>

      {allComments.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="w-24 h-24 rounded-full bg-[#272727] flex items-center justify-center mb-6">
            <MessageSquare size={48} className="text-[#3f3f3f]" />
          </div>
          <h3 className="text-lg font-medium mb-2">No comments yet</h3>
          <p className="text-[#aaa] max-w-md">
            Comments from viewers on your videos will appear here.
          </p>
        </div>
      ) : (
        <div className="bg-[#1f1f1f] rounded-xl divide-y divide-[#303030]">
          {allComments.map((comment) => (
            <div key={comment._id} className="flex items-start gap-4 p-4 hover:bg-[#272727] transition-colors">
              <div className="w-10 h-10 rounded-full bg-[#3f3f3f] flex items-center justify-center text-sm font-bold shrink-0">
                {comment.user?.username?.charAt(0)?.toUpperCase() || "?"}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-medium">{comment.user?.username || "Unknown"}</span>
                  <span className="text-xs text-[#717171]">
                    {new Date(comment.createdAt).toLocaleDateString()}
                  </span>
                  {comment.videoTitle && (
                    <span className="text-xs text-[#3ea6ff] flex items-center gap-1">
                      <Film size={10} /> {comment.videoTitle}
                    </span>
                  )}
                </div>
                <p className="text-sm mt-1 text-[#e5e5e5]">{comment.text || comment.content}</p>
              </div>
              <button
                onClick={() => handleDelete(comment._id)}
                className="p-2 rounded-full hover:bg-[#3f3f3f] transition-colors shrink-0"
                title="Delete comment"
              >
                <Trash2 size={14} className="text-[#aaa]" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default StudioComments
