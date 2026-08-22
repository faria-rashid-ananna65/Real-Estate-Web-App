import { createContext, useContext, useEffect, useState, useRef } from 'react';
import { io } from 'socket.io-client';
import { useAuth } from './AuthContext';

const SocketContext = createContext(null);

const SOCKET_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const SocketProvider = ({ children }) => {
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [socket, setSocket] = useState(null);
  const { user } = useAuth();
  const userIdRef = useRef(null);
  const socketRef = useRef(null);

  useEffect(() => {
    if (user && user._id !== userIdRef.current) {
      userIdRef.current = user._id;

      if (socketRef.current) {
        socketRef.current.disconnect();
      }

      const newSocket = io(SOCKET_URL, {
        withCredentials: true,
        transports: ['websocket', 'polling'],
      });

      socketRef.current = newSocket;

      newSocket.on('connect', () => {
        newSocket.emit('join-room', user._id);
        setSocket(newSocket);
      });

      newSocket.on('connect_error', (err) => {
        console.error('Socket connection error:', err.message);
      });

      newSocket.on('online-users', (users) => {
        setOnlineUsers(users);
      });

      return () => {
        newSocket.disconnect();
        socketRef.current = null;
        userIdRef.current = null;
        setSocket(null);
      };
    }

    if (!user && socketRef.current) {
      socketRef.current.disconnect();
      socketRef.current = null;
      userIdRef.current = null;
      setSocket(null);
      setOnlineUsers([]);
    }
  }, [user?._id]);

  return (
    <SocketContext.Provider value={{ socket, onlineUsers }}>
      {children}
    </SocketContext.Provider>
  );
};

export const useSocket = () => {
  const context = useContext(SocketContext);
  if (!context) {
    throw new Error('useSocket must be used within a SocketProvider');
  }
  return context;
};
