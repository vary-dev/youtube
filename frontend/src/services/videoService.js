import api from "./api"

// ── Videos ──────────────────────────────────────────────

export const getVideos = async (params = {}) => {
  const response = await api.get("/videos", { params })
  return response.data
}

export const getCategories = async () => {
  const response = await api.get("/videos/categories")
  return response.data
}

export const getVideoById = async (id) => {
  const response = await api.get(`/videos/${id}`)
  return response.data
}

export const searchVideos = async (query, params = {}) => {
  const response = await api.get("/videos/search", {
    params: { q: query, ...params },
  })
  return response.data
}

export const getTrendingVideos = async () => {
  const response = await api.get("/videos/trending")
  return response.data
}

// ── Comments ────────────────────────────────────────────

export const getComments = async (videoId, page = 1, limit = 20) => {
  const response = await api.get(`/comments/video/${videoId}`, {
    params: { page, limit },
  })
  return response.data
}

export const getCommentReplies = async (commentId) => {
  const response = await api.get(`/comments/${commentId}/replies`)
  return response.data
}

export const addComment = async (videoId, content, parentCommentId = null) => {
  const response = await api.post("/comments", {
    videoId,
    content,
    parentCommentId,
  })
  return response.data
}

export const updateComment = async (commentId, content) => {
  const response = await api.put(`/comments/${commentId}`, { content })
  return response.data
}

export const deleteComment = async (commentId) => {
  const response = await api.delete(`/comments/${commentId}`)
  return response.data
}

// ── Likes ───────────────────────────────────────────────

export const toggleVideoLike = async (videoId) => {
  const response = await api.post(`/likes/video/${videoId}`)
  return response.data
}

export const toggleCommentLike = async (commentId) => {
  const response = await api.post(`/likes/comment/${commentId}`)
  return response.data
}

export const getVideoLikeStatus = async (videoId) => {
  const response = await api.get(`/likes/video/${videoId}/status`)
  return response.data
}

export const getLikedVideos = async () => {
  const response = await api.get("/likes/videos")
  return response.data
}

// ── Watch later ─────────────────────────────────────────

export const toggleWatchLater = async (videoId) => {
  const response = await api.post(`/watch-later/${videoId}`)
  return response.data
}

export const getWatchLaterStatus = async (videoId) => {
  const response = await api.get(`/watch-later/${videoId}/status`)
  return response.data
}

export const getWatchLaterVideos = async () => {
  const response = await api.get("/watch-later")
  return response.data
}

// ── Subscriptions ───────────────────────────────────────

export const toggleSubscription = async (channelId) => {
  const response = await api.post(`/subscriptions/channel/${channelId}`)
  return response.data
}

export const getUserSubscriptions = async (userId) => {
  const response = await api.get(`/subscriptions/user/${userId}`)
  return response.data
}

export const checkSubscription = async (channelId) => {
  const response = await api.get(`/subscriptions/check/${channelId}`)
  return response.data
}

// ── Channels ────────────────────────────────────────────

export const getChannel = async (channelId) => {
  const response = await api.get(`/channels/${channelId}`)
  return response.data
}

export const createChannel = async (name, description) => {
  const response = await api.post("/channels", { name, description })
  return response.data
}

// ── Users ───────────────────────────────────────────────

export const getUserProfile = async (userId) => {
  const response = await api.get(`/users/${userId}`)
  return response.data
}

export const getUserVideos = async (userId) => {
  const response = await api.get(`/users/${userId}/videos`)
  return response.data
}
