import apiClient from './client';

export const getStats = () => apiClient.get('/admin/stats');
export const listAllVideos = () => apiClient.get('/admin/videos');
export const adminDeleteVideo = (id) => apiClient.delete(`/admin/videos/${id}`);
export const getAdminUsers = () => apiClient.get('/admin/users');
export const updateUserRole = (userId, role) => apiClient.put(`/admin/users/${userId}/role`, { role });