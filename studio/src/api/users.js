import apiClient from './client';

export const getUserProfile = (id) => apiClient.get(`/users/${id}`);
export const updateUserProfile = (data) => apiClient.put('/users/me', data);
export const uploadAvatar = (file) => {
  const fd = new FormData();
  fd.append('avatar', file);
  return apiClient.post('/users/me/avatar', fd, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};
export const getUserVideos = (userId) => apiClient.get(`/users/${userId}/videos`);
export const getUserChannels = (userId) => apiClient.get(`/users/${userId}/channels`);