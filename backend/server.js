import 'dotenv/config';
import http from 'http';
import { Server } from 'socket.io';

import app from './src/app.js';
import connectDB from './src/config/db.js';
import Message from './src/models/Message.js';
import Conversation from './src/models/Conversation.js';

connectDB();

const server = http.createServer(app);
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';

const io = new Server(server, {
  cors: {
    origin: CLIENT_URL,
    credentials: true,
  },
  transports: ['websocket', 'polling'],
});

app.set('io', io);

const onlineUsers = new Map();

io.on('connection', (socket) => {
  socket.on('join-room', (userId) => {
    if (!userId) return;
    onlineUsers.set(userId, socket.id);
    socket.join(userId);
    io.emit('online-users', Array.from(onlineUsers.keys()));
  });

  socket.on('send-message', async (data) => {
    try {
      const { conversationId, senderId, text, image, video } = data;

      if (!conversationId || !senderId) return;

      const message = await Message.create({
        conversation: conversationId,
        sender: senderId,
        text: text || '',
        image: image || '',
        video: video || '',
      });

      await Conversation.findByIdAndUpdate(conversationId, {
        lastMessage: text || (image ? '[Image]' : video ? '[Video]' : ''),
        lastMessageAt: new Date(),
      });

      const populatedMessage = await Message.findById(message._id).populate(
        'sender',
        'name avatar'
      );

      const conversation = await Conversation.findById(conversationId);
      if (conversation) {
        conversation.participants.forEach((participantId) => {
          const participantStr = participantId.toString();
          io.to(participantStr).emit('receive-message', populatedMessage);
        });
      }
    } catch (error) {
      console.error('Socket send-message error:', error.message);
    }
  });

  socket.on('typing', async (data) => {
    try {
      const { conversationId, senderId } = data;
      if (!conversationId) return;

      const conversation = await Conversation.findById(conversationId);
      if (conversation) {
        conversation.participants.forEach((participantId) => {
          const participantStr = participantId.toString();
          if (participantStr !== senderId) {
            io.to(participantStr).emit('user-typing', {
              conversationId,
              senderId,
            });
          }
        });
      }
    } catch (error) {
      console.error('Socket typing error:', error.message);
    }
  });

  socket.on('stop-typing', async (data) => {
    try {
      const { conversationId, senderId } = data;
      if (!conversationId) return;

      const conversation = await Conversation.findById(conversationId);
      if (conversation) {
        conversation.participants.forEach((participantId) => {
          const participantStr = participantId.toString();
          if (participantStr !== senderId) {
            io.to(participantStr).emit('user-stop-typing', {
              conversationId,
              senderId,
            });
          }
        });
      }
    } catch (error) {
      console.error('Socket stop-typing error:', error.message);
    }
  });

  socket.on('disconnect', () => {
    for (const [userId, socketId] of onlineUsers.entries()) {
      if (socketId === socket.id) {
        onlineUsers.delete(userId);
        break;
      }
    }
    io.emit('online-users', Array.from(onlineUsers.keys()));
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});