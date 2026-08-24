import { useState, useEffect, useRef } from "react"
import { ThumbsUp, ThumbsDown } from "lucide-react"

import { useAuth } from "../context/AuthContext"
import { getComments, addComment, getCommentReplies, toggleCommentLike } from "../services/videoService"
import { formatTimeAgo, formatViews } from "../services/helpers"
import { getSocket } from "../services/socket"

function Comments({ videoId }) {
  const { user, isAuthenticated } = useAuth()

  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(true)
  const [newComment, setNewComment] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [expandedReplies, setExpandedReplies] = useState({})
  const [replies, setReplies] = useState({})
  const inputRef = useRef(null)

  // Fetch comments
  useEffect(() => {
    let cancelled = false

    const fetchComments = async () => {
      setLoading(true)

      try {
        const data = await getComments(videoId)
        if (!cancelled) {
          setComments(data.comments || [])
        }
      } catch (err) {
        console.error("Failed to load comments:", err)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    fetchComments()

    // Listen for real-time new comments
    const socket = getSocket()

    const handleNewComment = (comment) => {
      if (comment.video === videoId && !comment.parentComment) {
        setComments((prev) => [comment, ...prev])
      }
    }

    socket.on("new-comment", handleNewComment)

    return () => {
      cancelled = true
      socket.off("new-comment", handleNewComment)
    }
  }, [videoId])

  // Post a new comment
  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!newComment.trim() || submitting) return

    if (!isAuthenticated) return

    setSubmitting(true)

    try {
      const comment = await addComment(videoId, newComment.trim())
      setComments((prev) => [comment, ...prev])
      setNewComment("")
    } catch (err) {
      console.error("Failed to post comment:", err)
    } finally {
      setSubmitting(false)
    }
  }

  // Load replies for a comment
  const handleShowReplies = async (commentId) => {
    if (expandedReplies[commentId]) {
      setExpandedReplies((prev) => ({ ...prev, [commentId]: false }))
      return
    }

    try {
      const data = await getCommentReplies(commentId)
      setReplies((prev) => ({ ...prev, [commentId]: data }))
      setExpandedReplies((prev) => ({ ...prev, [commentId]: true }))
    } catch (err) {
      console.error("Failed to load replies:", err)
    }
  }

  // Like a comment
  const handleLikeComment = async (commentId) => {
    if (!isAuthenticated) return

    try {
      const result = await toggleCommentLike(commentId)
      // Update the comment's like count in the list
      setComments((prev) =>
        prev.map((c) =>
          c._id === commentId ? { ...c, likesCount: result.likesCount } : c
        )
      )
    } catch (err) {
      console.error("Like comment failed:", err)
    }
  }

  return (
    <section className="mt-8">

      <h2 className="text-xl font-bold mb-6 text-gray-950 dark:text-gray-100">
        Comments
      </h2>

      {/* Add comment */}
      <form onSubmit={handleSubmit} className="flex gap-3 mb-8">

        {isAuthenticated && user?.avatar ? (
          <img
            src={user.avatar}
            alt={user.username}
            className="w-10 h-10 rounded-full shrink-0 object-cover"
          />
        ) : (
          <div className="w-10 h-10 rounded-full bg-gray-300 dark:bg-white/15 shrink-0" />
        )}

        <div className="flex-1">
          <input
            ref={inputRef}
            type="text"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder={isAuthenticated ? "Add a comment..." : "Sign in to comment"}
            disabled={!isAuthenticated}
            className="w-full border-b border-gray-300 dark:border-white/15 outline-none py-2 bg-transparent text-gray-950 dark:text-gray-100 focus:border-black dark:focus:border-white disabled:bg-transparent disabled:text-gray-400 dark:disabled:text-gray-500"
          />

          {newComment.trim() && (
            <div className="flex justify-end gap-2 mt-2">
              <button
                type="button"
                onClick={() => setNewComment("")}
                className="px-4 py-2 text-sm font-medium rounded-full hover:bg-gray-100 dark:hover:bg-white/10 dark:text-gray-100"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={submitting}
                className="px-4 py-2 text-sm font-medium bg-blue-600 text-white rounded-full hover:bg-blue-700 disabled:opacity-50"
              >
                {submitting ? "Posting..." : "Comment"}
              </button>
            </div>
          )}
        </div>

      </form>

      {/* Comments list */}
      {loading ? (
        <div className="flex justify-center py-6">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 dark:border-gray-100" />
        </div>
      ) : comments.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400 text-center py-6">No comments yet. Be the first!</p>
      ) : (
        <div className="space-y-7">

          {comments.map((comment) => (

            <div
              key={comment._id}
              className="flex gap-4"
            >

              <img
                src={comment.user?.avatar || "https://i.pravatar.cc/100"}
                alt={comment.user?.username}
                className="w-10 h-10 rounded-full object-cover"
              />

              <div className="flex-1">

                <p className="font-semibold text-sm text-gray-950 dark:text-gray-100">
                  {comment.user?.username || "Anonymous"}
                  <span className="font-normal text-gray-500 dark:text-gray-400 ml-2 text-xs">
                    {formatTimeAgo(comment.createdAt)}
                  </span>
                </p>

                <p className="mt-1 text-sm leading-6 text-gray-800 dark:text-gray-300">
                  {comment.content}
                </p>

                <div className="flex items-center gap-3 mt-2 text-gray-700 dark:text-gray-300">

                  <button
                    onClick={() => handleLikeComment(comment._id)}
                    className="flex items-center gap-1 text-sm"
                  >
                    <ThumbsUp size={16} />
                    {comment.likesCount > 0 && formatViews(comment.likesCount)}
                  </button>

                  <button>
                    <ThumbsDown size={16} />
                  </button>

                  <button className="text-sm font-medium">
                    Reply
                  </button>

                </div>

                {/* Replies toggle */}
                {comment.replyCount > 0 || (replies[comment._id] && replies[comment._id].length > 0) ? (
                  <button
                    onClick={() => handleShowReplies(comment._id)}
                    className="text-blue-600 dark:text-blue-400 text-sm font-medium mt-2 hover:underline"
                  >
                    {expandedReplies[comment._id]
                      ? "Hide replies"
                      : `View replies`}
                  </button>
                ) : null}

                {/* Replies */}
                {expandedReplies[comment._id] && replies[comment._id] && (
                  <div className="mt-3 space-y-4 pl-2 border-l-2 border-gray-200 dark:border-white/10">
                    {replies[comment._id].map((reply) => (
                      <div key={reply._id} className="flex gap-3">
                        <img
                          src={reply.user?.avatar || "https://i.pravatar.cc/100"}
                          alt={reply.user?.username}
                          className="w-8 h-8 rounded-full object-cover"
                        />

                        <div>
                          <p className="font-semibold text-sm text-gray-950 dark:text-gray-100">
                            {reply.user?.username || "Anonymous"}
                            <span className="font-normal text-gray-500 dark:text-gray-400 ml-2 text-xs">
                              {formatTimeAgo(reply.createdAt)}
                            </span>
                          </p>

                          <p className="mt-1 text-sm leading-5 text-gray-800 dark:text-gray-300">
                            {reply.content}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

              </div>

            </div>

          ))}

        </div>
      )}

    </section>
  )
}

export default Comments
