import apiClient from './client';

export const toggleVideoLike = (videoId) => apiClient.post(`/likes/video/${videoId}`);
export const toggleCommentLike = (commentId) => apiClient.post(`/likes/comment/${commentId}`);
export const getVideoLikeStatus = (videoId) => apiClient.get(`/likes/video/${videoId}/status`);