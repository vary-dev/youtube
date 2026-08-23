import apiClient from './client';

export const createChannel = (data) => apiClient.post('/channels', data);
export const getChannel = (id) => apiClient.get(`/channels/${id}`);
export const updateChannel = (id, data) => apiClient.put(`/channels/${id}`, data);
export const uploadBanner = (id, file) => {
  const fd = new FormData();
  fd.append('banner', file);
  return apiClient.post(`/channels/${id}/banner`, fd, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};