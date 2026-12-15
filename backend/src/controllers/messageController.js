import Conversation from '../models/Conversation.js';
import Message from '../models/Message.js';
import User from '../models/User.js';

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

const getMessages = async (req, res, next) => {
  try {
    const { conversationId } = req.params;

    const messages = await Message.find({ conversation: conversationId })
      .sort({ createdAt: 1 })
      .populate('sender', 'name avatar');

    // Mark incoming messages in this thread as read once opened
    await Message.updateMany(
      {
        conversation: conversationId,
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

const sendMessage = async (req, res, next) => {
  try {
    const { conversationId, text, image, video } = req.body;

    if (!conversationId) {
      return res.status(400).json({ message: 'Conversation ID is required' });
    }

    const cleanText = typeof text === 'string' ? text.trim() : '';

    const message = await Message.create({
      conversation: conversationId,
      sender: req.user._id,
      text: cleanText,
      image: image || '',
      video: video || '',
    });

    const previewText = cleanText || (image ? '[Image]' : video ? '[Video]' : '');

    await Conversation.findByIdAndUpdate(conversationId, {
      lastMessage: previewText,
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