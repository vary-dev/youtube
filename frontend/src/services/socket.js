import { io } from "socket.io-client"

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || "http://localhost:5000"

let socket = null

export const connectSocket = () => {
  if (!socket) {
    socket = io(SOCKET_URL, {
      transports: ["websocket", "polling"],
      autoConnect: true,
    })
  }

  return socket
}

export const getSocket = () => {
  if (!socket) {
    return connectSocket()
  }

  return socket
}

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect()
    socket = null
  }
}

export const joinVideo = (videoId) => {
  getSocket().emit("join-video", videoId)
}

export const leaveVideo = (videoId) => {
  getSocket().emit("leave-video", videoId)
}

export const joinChannel = (channelId) => {
  getSocket().emit("join-channel", channelId)
}

export const leaveChannel = (channelId) => {
  getSocket().emit("leave-channel", channelId)
}
