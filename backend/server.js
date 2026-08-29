import express from 'express';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import { Server } from 'socket.io';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import 'dotenv/config';

import connectDB from './config/db.js';
import errorHandler from './middleware/errorHandler.js';
import Message from './models/Message.js';
import Conversation from './models/Conversation.js';
import authRoutes from './routes/authRoutes.js';
import propertyRoutes from './routes/propertyRoutes.js';
import contactRoutes from './routes/contactRoutes.js';
import messageRoutes from './routes/messageRoutes.js';
import uploadRoutes from './routes/uploadRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

connectDB();

const app = express();
const server = http.createServer(app);

const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';

const io = new Server(server, {
  cors: {
    origin: CLIENT_URL,
    credentials: true,
  },
  transports: ['websocket', 'polling'],
});

app.use(
  helmet({
    crossOriginResourcePolicy: false,
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        imgSrc: ["'self'", 'data:', 'https://ik.imagekit.io', 'https://images.unsplash.com'],
        scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'"],
        styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        fontSrc: ["'self'", 'https://fonts.gstatic.com'],
        connectSrc: ["'self'"],
      },
    },
  })
);
app.use(morgan('dev'));
app.use(compression());
app.use(
  cors({
    origin: CLIENT_URL,
    credentials: true,
  })
);
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use('/api/auth', authRoutes);
app.use('/api/properties', propertyRoutes);
app.use('/api/contacts', contactRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/upload', uploadRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

if (process.env.NODE_ENV === 'production') {
  const frontendPath = path.join(__dirname, '..', 'frontend', 'dist');
  app.use(express.static(frontendPath));
  app.get('*', (req, res) => {
    res.sendFile(path.join(frontendPath, 'index.html'));
  });
}

app.use(errorHandler);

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
