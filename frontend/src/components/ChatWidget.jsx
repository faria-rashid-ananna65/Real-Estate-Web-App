import { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMessageCircle, FiX, FiSend, FiImage } from 'react-icons/fi';
import { useAuth } from '../contexts/AuthContext';
import { useSocket } from '../contexts/SocketContext';
import { messageAPI } from '../services/api';
import toast from 'react-hot-toast';

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [conversation, setConversation] = useState(null);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const { user } = useAuth();
  const { socket } = useSocket();
  const conversationRef = useRef(null);
  const adminIdRef = useRef(null);

  const initConversation = useCallback(async () => {
    try {
      const { data: admin } = await messageAPI.getAdmin();
      adminIdRef.current = admin._id;

      const { data: conv } = await messageAPI.getConversation(admin._id);
      setConversation(conv);
      conversationRef.current = conv;

      const { data: msgs } = await messageAPI.getMessages(conv._id);
      setMessages(msgs);
    } catch {
      // Will create conversation on first message
    }
  }, []);

  useEffect(() => {
    if (user && isOpen && !conversationRef.current) {
      initConversation();
    }
  }, [user?._id, isOpen]);

  useEffect(() => {
    if (!socket) return;

    const handleReceiveMessage = (message) => {
      const conv = conversationRef.current;
      if (conv && message.conversation === conv._id) {
        setMessages((prev) => {
          if (prev.some((m) => m._id === message._id)) return prev;
          return [...prev, message];
        });
      }
    };

    const handleTyping = (data) => {
      const conv = conversationRef.current;
      if (conv && data.conversationId === conv._id) {
        setIsTyping(true);
      }
    };

    const handleStopTyping = (data) => {
      const conv = conversationRef.current;
      if (conv && data.conversationId === conv._id) {
        setIsTyping(false);
      }
    };

    socket.on('receive-message', handleReceiveMessage);
    socket.on('user-typing', handleTyping);
    socket.on('user-stop-typing', handleStopTyping);

    return () => {
      socket.off('receive-message', handleReceiveMessage);
      socket.off('user-typing', handleTyping);
      socket.off('user-stop-typing', handleStopTyping);
    };
  }, [socket]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!newMessage.trim() || !user) return;

    if (!socket) {
      toast.error('Not connected. Please wait...');
      return;
    }

    let conv = conversation;

    try {
      if (!conv) {
        if (!adminIdRef.current) {
          const { data: admin } = await messageAPI.getAdmin();
          adminIdRef.current = admin._id;
        }
        const { data: newConv } = await messageAPI.getConversation(adminIdRef.current);
        conv = newConv;
        setConversation(conv);
        conversationRef.current = conv;
      }

      socket.emit('send-message', {
        conversationId: conv._id,
        senderId: user._id,
        text: newMessage,
      });
      setNewMessage('');
    } catch {
      toast.error('Failed to send message');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="fixed bottom-20 right-4 left-4 sm:bottom-24 sm:left-auto sm:right-6 sm:w-80 bg-dark-900 border border-primary-900/30 rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className="bg-gradient-to-r from-primary-700 to-primary-800 px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-accent-500 flex items-center justify-center">
                  <span className="text-white text-sm font-bold">A</span>
                </div>
                <div>
                  <p className="text-white text-sm font-medium">Admin</p>
                  <p className="text-green-300 text-xs">
                    {socket ? 'Online' : 'Connecting...'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/70 hover:text-white"
              >
                <FiX size={18} />
              </button>
            </div>

            {!user ? (
              <div className="p-6 text-center">
                <p className="text-gray-400 text-sm mb-4">
                  Login to chat with admin
                </p>
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="inline-block px-6 py-2.5 rounded-xl bg-gradient-to-r from-primary-600 to-primary-700 text-white text-sm font-medium hover:from-primary-500 hover:to-primary-600 transition-all"
                >
                  Login
                </Link>
              </div>
            ) : (
              <>
                <div className="h-56 sm:h-64 overflow-y-auto p-4 space-y-3">
                  {messages.length === 0 && (
                    <p className="text-gray-500 text-center text-sm">
                      Start a conversation
                    </p>
                  )}
                  {messages.map((msg) => (
                    <div
                      key={msg._id}
                      className={`flex ${
                        msg.sender._id === user?._id ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      <div
                        className={`max-w-[75%] px-3 py-2 rounded-xl text-sm ${
                          msg.sender._id === user?._id
                            ? 'bg-primary-700 text-white'
                            : 'bg-dark-800 text-gray-300'
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))}
                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="bg-dark-800 px-3 py-2 rounded-xl text-sm text-gray-400">
                        Typing...
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                <div className="p-3 border-t border-primary-900/30">
                  <div className="flex items-center gap-2">
                    <button className="p-2 text-gray-400 hover:text-accent-400 transition-colors hidden sm:block">
                      <FiImage size={18} />
                    </button>
                    <input
                      type="text"
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyDown={handleKeyDown}
                      placeholder="Message..."
                      className="flex-1 min-w-0 bg-dark-800 border border-primary-900/30 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary-600"
                    />
                    <button
                      onClick={handleSend}
                      disabled={!newMessage.trim() || !socket}
                      className="p-2 bg-primary-700 rounded-lg text-white hover:bg-primary-600 transition-colors disabled:opacity-50"
                    >
                      <FiSend size={18} />
                    </button>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-r from-primary-600 to-primary-700 flex items-center justify-center text-white shadow-lg hover:from-primary-500 hover:to-primary-600 transition-all"
      >
        {isOpen ? <FiX size={22} /> : <FiMessageCircle size={22} />}
      </motion.button>
    </div>
  );
};

export default ChatWidget;
