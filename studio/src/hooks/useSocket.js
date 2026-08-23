import { useEffect, useRef } from 'react';
import io from 'socket.io-client';

export const useSocket = (room, roomType = 'video') => {
  const socket = useRef(null);

  useEffect(() => {
    socket.current = io(import.meta.env.VITE_SOCKET_URL);
    const event = roomType === 'video' ? 'join-video' : 'join-channel';
    socket.current.emit(event, room);

    return () => {
      const leaveEvent = roomType === 'video' ? 'leave-video' : 'leave-channel';
      socket.current.emit(leaveEvent, room);
      socket.current.disconnect();
    };
  }, [room, roomType]);

  return socket.current;
};