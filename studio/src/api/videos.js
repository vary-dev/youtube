import apiClient from './client';

export const listVideos = (params) => apiClient.get('/videos', { params });
export const getVideo = (id) => apiClient.get(`/videos/${id}`);
export const uploadVideo = (formData) => apiClient.post('/videos', formData, {
  headers: { 'Content-Type': 'multipart/form-data' },
});
export const updateVideo = (id, data) => apiClient.put(`/videos/${id}`, data);
export const deleteVideo = (id) => apiClient.delete(`/videos/${id}`);
export const getTrending = () => apiClient.get('/videos/trending');
export const getUserVideos = (userId) => apiClient.get(`/users/${userId}/videos`);