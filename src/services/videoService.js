import api from "./api"

export const getVideos = async () => {
  const response = await api.get("/videos")
  return response.data
}

export const getVideoById = async (id) => {
  const response = await api.get(`/videos/${id}`)
  return response.data
}

export const searchVideos = async (query) => {
  const response = await api.get(
    `/videos/search?q=${encodeURIComponent(query)}`
  )

  return response.data
}