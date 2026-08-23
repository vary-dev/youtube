import apiClient from './client';

export const addComment = (data) => apiClient.post('/comments', data);
export const getComments = (videoId, params) => apiClient.get(`/comments/video/${videoId}`, { params });
export const updateComment = (id, data) => apiClient.put(`/comments/${id}`, data);
export const deleteComment = (id) => apiClient.delete(`/comments/${id}`);