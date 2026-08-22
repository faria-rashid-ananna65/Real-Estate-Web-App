import { useState, useEffect, useRef } from 'react';
import {
  FiSearch,
  FiSend,
  FiImage,
  FiArrowLeft,
  FiVideo,
  FiSmile,
} from 'react-icons/fi';
import { useAuth } from '../../contexts/AuthContext';
import { useSocket } from '../../contexts/SocketContext';
import { messageAPI, uploadAPI } from '../../services/api';
import toast from 'react-hot-toast';

const AdminChat = () => {
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [typing, setTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const { user } = useAuth();
  const { socket, onlineUsers } = useSocket();
  const selectedConvRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  useEffect(() => {
    fetchConversations();
  }, []);

  useEffect(() => {
    selectedConvRef.current = selectedConversation;
  }, [selectedConversation]);

  useEffect(() => {
    if (!socket) return;

    const handleReceiveMessage = (message) => {
      const conv = selectedConvRef.current;
      if (conv && message.conversation === conv._id) {
        setMessages((prev) => {
          if (prev.some((m) => m._id === message._id)) return prev;
          return [...prev, message];
        });
      }
      fetchConversations();
    };

    const handleTyping = (data) => {
      const conv = selectedConvRef.current;
      if (conv && data.conversationId === conv._id) {
        setTyping(true);
      }
    };

    const handleStopTyping = (data) => {
      const conv = selectedConvRef.current;
      if (conv && data.conversationId === conv._id) {
        setTyping(false);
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

  const fetchConversations = async () => {
    try {
      const { data } = await messageAPI.getConversations();
      setConversations(data);
    } catch {
      // silently fail
    }
  };

  const selectConversation = async (conv) => {
    setSelectedConversation(conv);
    setMessages([]);
    try {
      const { data } = await messageAPI.getMessages(conv._id);
      setMessages(data);
    } catch {
      // silently fail
    }
  };

  const handleSend = async () => {
    if (!newMessage.trim() || !selectedConversation) return;

    try {
      socket?.emit('send-message', {
        conversationId: selectedConversation._id,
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

  const handleTyping = () => {
    if (socket && selectedConversation) {
      socket.emit('typing', {
        conversationId: selectedConversation._id,
        senderId: user._id,
      });

      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
      typingTimeoutRef.current = setTimeout(() => {
        socket.emit('stop-typing', {
          conversationId: selectedConversation._id,
          senderId: user._id,
        });
      }, 2000);
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file || !selectedConversation) return;

    const formDataObj = new FormData();
    formDataObj.append('file', file);

    try {
      const { data } = await uploadAPI.upload(formDataObj);
      socket?.emit('send-message', {
        conversationId: selectedConversation._id,
        senderId: user._id,
        image: data.url,
      });
    } catch {
      toast.error('Failed to upload image');
    }
  };

  const handleVideoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file || !selectedConversation) return;

    const formDataObj = new FormData();
    formDataObj.append('file', file);

    try {
      const { data } = await uploadAPI.upload(formDataObj);
      socket?.emit('send-message', {
        conversationId: selectedConversation._id,
        senderId: user._id,
        video: data.url,
      });
    } catch {
      toast.error('Failed to upload video');
    }
  };

  const filteredConversations = conversations.filter((conv) => {
    const participant = conv.participants.find((p) => p._id !== user?._id);
    return participant?.name?.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const getOtherUser = (conv) => {
    return conv.participants.find((p) => p._id !== user?._id);
  };

  return (
    <div className="flex h-full min-h-0 bg-dark-900 border border-primary-900/20 rounded-2xl overflow-hidden">
      {/* Sidebar */}
      <div
        className={`${
          selectedConversation ? 'hidden md:flex' : 'flex'
        } w-full md:w-80 flex-col border-r border-primary-900/20 min-h-0`}
      >
        <div className="p-3 md:p-4 border-b border-primary-900/20">
          <h2 className="text-lg font-bold mb-3">Chats</h2>
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search..."
              className="w-full bg-dark-800 border border-primary-900/30 rounded-xl pl-10 pr-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-primary-600"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto min-h-0">
          {filteredConversations.length === 0 ? (
            <p className="text-gray-500 text-sm text-center py-8">
              No conversations yet
            </p>
          ) : (
            filteredConversations.map((conv) => {
              const otherUser = getOtherUser(conv);
              const isOnline = onlineUsers.includes(otherUser?._id);
              const isSelected = selectedConversation?._id === conv._id;

              return (
                <button
                  key={conv._id}
                  onClick={() => selectConversation(conv)}
                  className={`w-full p-3 md:p-4 flex items-center gap-3 hover:bg-dark-800 transition-colors border-b border-primary-900/10 ${
                    isSelected ? 'bg-dark-800' : ''
                  }`}
                >
                  <div className="relative flex-shrink-0">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                      <span className="text-white text-sm font-bold">
                        {otherUser?.name?.charAt(0) || 'U'}
                      </span>
                    </div>
                    <div
                      className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-dark-900 ${
                        isOnline ? 'bg-green-500' : 'bg-gray-500'
                      }`}
                    />
                  </div>
                  <div className="flex-1 min-w-0 text-left">
                    <p className="text-white text-sm font-medium truncate">
                      {otherUser?.name || 'Unknown User'}
                    </p>
                    <p className="text-gray-500 text-xs truncate">
                      {conv.lastMessage || 'Start a conversation'}
                    </p>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Chat Area */}
      {selectedConversation ? (
        <div className="flex-1 flex flex-col min-h-0 min-w-0">
          {/* Chat Header */}
          <div className="px-3 py-2.5 md:p-4 border-b border-primary-900/20 flex items-center gap-2 md:gap-3 flex-shrink-0">
            <button
              onClick={() => setSelectedConversation(null)}
              className="p-1.5 md:hidden text-gray-400 hover:text-white hover:bg-dark-800 rounded-lg transition-colors"
            >
              <FiArrowLeft size={20} />
            </button>
            <div className="relative flex-shrink-0">
              <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                <span className="text-white text-sm font-bold">
                  {getOtherUser(selectedConversation)?.name?.charAt(0) || 'U'}
                </span>
              </div>
              <div
                className={`absolute bottom-0 right-0 w-2.5 h-2.5 md:w-3 md:h-3 rounded-full border-2 border-dark-900 ${
                  onlineUsers.includes(getOtherUser(selectedConversation)?._id)
                    ? 'bg-green-500'
                    : 'bg-gray-500'
                }`}
              />
            </div>
            <div className="min-w-0">
              <p className="text-white font-medium text-sm truncate">
                {getOtherUser(selectedConversation)?.name || 'Unknown User'}
              </p>
              <p className="text-gray-500 text-xs">
                {onlineUsers.includes(getOtherUser(selectedConversation)?._id)
                  ? 'Online'
                  : 'Offline'}
              </p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 md:p-4 space-y-3 md:space-y-4 min-h-0">
            {messages.map((msg) => (
              <div
                key={msg._id}
                className={`flex ${
                  msg.sender._id === user?._id ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-[80%] md:max-w-[70%] ${
                    msg.sender._id === user?._id
                      ? 'bg-primary-700 text-white'
                      : 'bg-dark-800 text-gray-300'
                  } rounded-2xl px-3 py-2 md:px-4 md:py-2.5`}
                >
                  {msg.text && <p className="text-sm break-words">{msg.text}</p>}
                  {msg.image && (
                    <img
                      src={msg.image}
                      alt="Sent"
                      className="rounded-xl max-w-full mt-2"
                    />
                  )}
                  {msg.video && (
                    <video
                      src={msg.video}
                      controls
                      className="rounded-xl max-w-full mt-2"
                    />
                  )}
                  <p className="text-[10px] mt-1 opacity-50">
                    {new Date(msg.createdAt).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="bg-dark-800 px-4 py-2.5 rounded-2xl text-sm text-gray-400">
                  Typing...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Message Input */}
          <div className="p-2 md:p-4 border-t border-primary-900/20 flex-shrink-0">
            <div className="flex items-center gap-1.5 md:gap-2">
              <div className="flex gap-0.5 md:gap-1 flex-shrink-0">
                <label className="p-1.5 md:p-2 text-gray-400 hover:text-accent-400 cursor-pointer transition-colors">
                  <FiImage size={18} />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
                <label className="p-1.5 md:p-2 text-gray-400 hover:text-accent-400 cursor-pointer transition-colors">
                  <FiVideo size={18} />
                  <input
                    type="file"
                    accept="video/*"
                    onChange={handleVideoUpload}
                    className="hidden"
                  />
                </label>
                <button className="p-1.5 md:p-2 text-gray-400 hover:text-accent-400 transition-colors hidden sm:block">
                  <FiSmile size={18} />
                </button>
              </div>
              <input
                type="text"
                value={newMessage}
                onChange={(e) => {
                  setNewMessage(e.target.value);
                  handleTyping();
                }}
                onKeyDown={handleKeyDown}
                placeholder="Message..."
                className="flex-1 min-w-0 bg-dark-800 border border-primary-900/30 rounded-xl px-3 py-2 md:px-4 md:py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary-600"
              />
              <button
                onClick={handleSend}
                disabled={!newMessage.trim()}
                className="p-2 md:p-2.5 bg-primary-700 rounded-xl text-white hover:bg-primary-600 transition-colors disabled:opacity-50 flex-shrink-0"
              >
                <FiSend size={18} />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 hidden md:flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-dark-800 flex items-center justify-center mx-auto mb-4">
              <FiSend className="text-gray-600 text-2xl" />
            </div>
            <p className="text-gray-500">Select a conversation</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminChat;
