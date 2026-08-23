import api from "../../services/api"

// ── Channel ──────────────────────────────────────────────────────
export const getChannel = (id) => api.get(`/channels/${id}`)
export const createChannel = (data) => api.post("/channels", data)
export const updateChannel = (id, data) => api.put(`/channels/${id}`, data)

export const uploadBanner = (id, file) => {
  const fd = new FormData()
  fd.append("banner", file)
  return api.post(`/channels/${id}/banner`, fd, {
    headers: { "Content-Type": "multipart/form-data" },
  })
}

// ── Videos ───────────────────────────────────────────────────────
export const getMyVideos = (userId) => api.get(`/users/${userId}/videos`)

export const getVideo = (id) => api.get(`/videos/${id}`)

export const uploadVideo = (formData) =>
  api.post("/videos", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  })

export const updateVideo = (id, data) => api.put(`/videos/${id}`, data)
export const deleteVideo = (id) => api.delete(`/videos/${id}`)

// ── Comments ─────────────────────────────────────────────────────
export const getComments = (videoId) => api.get(`/comments/video/${videoId}`)
export const deleteComment = (id) => api.delete(`/comments/${id}`)

// ── User / Profile ───────────────────────────────────────────────
export const updateProfile = (data) => api.put("/users/me", data)

export const uploadAvatar = (file) => {
  const fd = new FormData()
  fd.append("avatar", file)
  return api.post("/users/me/avatar", fd, {
    headers: { "Content-Type": "multipart/form-data" },
  })
}

// ── Admin ────────────────────────────────────────────────────────
export const getAdminStats = () => api.get("/admin/stats")
export const getAdminVideos = () => api.get("/admin/videos")
export const adminDeleteVideo = (id) => api.delete(`/admin/videos/${id}`)
export const getAdminUsers = () => api.get("/admin/users")
export const updateUserRole = (userId, role) =>
  api.put(`/admin/users/${userId}/role`, { role })
