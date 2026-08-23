import apiClient from './client';

export const toggleSubscription = (channelId) => apiClient.post(`/subscriptions/channel/${channelId}`);
export const getUserSubscriptions = (userId) => apiClient.get(`/subscriptions/user/${userId}`);
export const getChannelSubscribers = (channelId) => apiClient.get(`/subscriptions/channel/${channelId}/subscribers`);
export const checkSubscription = (channelId) => apiClient.get(`/subscriptions/check/${channelId}`);