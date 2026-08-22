import express from 'express';
import {
  getAdmin,
  getOrCreateConversation,
  getConversations,
  getMessages,
  sendMessage,
  getUnreadCount,
} from '../controllers/messageController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/admin', getAdmin);
router.get('/conversations', protect, getConversations);
router.get('/conversation/:userId', protect, getOrCreateConversation);
router.get('/unread/:conversationId', protect, getUnreadCount);
router.get('/:conversationId', protect, getMessages);
router.post('/', protect, sendMessage);

export default router;
