import Conversation from '../models/Conversation.js';
import Message from '../models/Message.js';
import User from '../models/User.js';

// @desc    Get first admin user
// @route   GET /api/messages/admin
const getAdmin = async (req, res, next) => {
  try {
    const admin = await User.findOne({ role: 'admin' }).select('_id name');
    if (!admin) {
      return res.status(404).json({ message: 'No admin found' });
    }
    res.status(200).json(admin);
  } catch (error) {
    next(error);
  }
};

// @desc    Get or create conversation between two users
// @route   GET /api/messages/conversation/:userId
const getOrCreateConversation = async (req, res, next) => {
  try {
    const { userId } = req.params;
    const currentUserId = req.user._id;

    const targetUser = await User.findById(userId);
    if (!targetUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    let conversation = await Conversation.findOne({
      participants: { $all: [currentUserId, userId] },
    });

    if (!conversation) {
      conversation = await Conversation.create({
        participants: [currentUserId, userId],
      });
    }

    res.status(200).json(conversation);
  } catch (error) {
    next(error);
  }
};

// @desc    Get all conversations for current user
// @route   GET /api/messages/conversations
const getConversations = async (req, res, next) => {
  try {
    const conversations = await Conversation.find({
      participants: req.user._id,
    })
      .sort({ lastMessageAt: -1 })
      .populate('participants', 'name email avatar role');

    res.status(200).json(conversations);
  } catch (error) {
    next(error);
  }
};

// @desc    Get messages in a conversation
// @route   GET /api/messages/:conversationId
const getMessages = async (req, res, next) => {
  try {
    const messages = await Message.find({
      conversation: req.params.conversationId,
    })
      .sort({ createdAt: 1 })
      .populate('sender', 'name avatar');

    await Message.updateMany(
      {
        conversation: req.params.conversationId,
        sender: { $ne: req.user._id },
        read: false,
      },
      { read: true }
    );

    res.status(200).json(messages);
  } catch (error) {
    next(error);
  }
};

// @desc    Send a message
// @route   POST /api/messages
const sendMessage = async (req, res, next) => {
  try {
    const { conversationId, text, image, video } = req.body;

    if (!conversationId) {
      return res.status(400).json({ message: 'Conversation ID is required' });
    }

    const message = await Message.create({
      conversation: conversationId,
      sender: req.user._id,
      text: text || '',
      image: image || '',
      video: video || '',
    });

    await Conversation.findByIdAndUpdate(conversationId, {
      lastMessage: text || (image ? '[Image]' : '[Video]'),
      lastMessageAt: new Date(),
    });

    const populatedMessage = await Message.findById(message._id).populate(
      'sender',
      'name avatar'
    );

    res.status(201).json(populatedMessage);
  } catch (error) {
    next(error);
  }
};

// @desc    Get unread count
// @route   GET /api/messages/unread/:conversationId
const getUnreadCount = async (req, res, next) => {
  try {
    const count = await Message.countDocuments({
      conversation: req.params.conversationId,
      sender: { $ne: req.user._id },
      read: false,
    });
    res.status(200).json({ count });
  } catch (error) {
    next(error);
  }
};

export {
  getAdmin,
  getOrCreateConversation,
  getConversations,
  getMessages,
  sendMessage,
  getUnreadCount,
};
