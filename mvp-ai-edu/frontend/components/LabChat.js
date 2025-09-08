import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaRobot, FaUser, FaPaperPlane, FaMicrophone, FaStop } from 'react-icons/fa';
import { useLabChat } from '../hooks/useLabChat';
import Button from './common/Button';
import { cn } from '../utils/cn';

const LabChat = ({ labId, isOpen, onClose }) => {
  const [inputValue, setInputValue] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const messagesEndRef = useRef(null);
  const { messages, loading, error, sendMessage, clearMessages } = useLabChat(labId);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!inputValue.trim() || loading) return;
    
    await sendMessage(inputValue);
    setInputValue('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend(e);
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    // TODO: Implementar grabación de voz
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0, x: 300 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 300 }}
      transition={{ type: "spring", damping: 25, stiffness: 200 }}
      className="fixed bottom-4 right-4 w-96 h-[500px] bg-dark/95 backdrop-blur-lg border border-accentPurple/30 rounded-2xl shadow-2xl z-50 flex flex-col"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-700">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-accentPurple/20 rounded-lg">
            <FaRobot className="text-accentPurple text-lg" />
          </div>
          <div>
            <h3 className="font-bold text-light">IA Assistant</h3>
            <p className="text-xs text-gray-400">Laboratorio {labId}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={clearMessages}
            className="text-gray-400 hover:text-light"
          >
            Limpiar
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-gray-400 hover:text-light"
          >
            ×
          </Button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <AnimatePresence>
          {messages.map((message, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: index * 0.1 }}
              className={cn(
                "flex gap-3",
                message.sender === 'user' ? 'justify-end' : 'justify-start'
              )}
            >
              {message.sender === 'ai' && (
                <div className="p-2 bg-accentPurple/20 rounded-lg">
                  <FaRobot className="text-accentPurple text-sm" />
                </div>
              )}
              <div
                className={cn(
                  "max-w-[80%] p-3 rounded-2xl",
                  message.sender === 'user'
                    ? 'bg-accentPurple text-light'
                    : 'bg-gray-800 text-light border border-gray-700'
                )}
              >
                <p className="text-sm whitespace-pre-wrap">{message.text}</p>
                <p className="text-xs opacity-70 mt-1">
                  {new Date(message.timestamp).toLocaleTimeString()}
                </p>
              </div>
              {message.sender === 'user' && (
                <div className="p-2 bg-accentOrange/20 rounded-lg">
                  <FaUser className="text-accentOrange text-sm" />
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
        
        {loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex gap-3"
          >
            <div className="p-2 bg-accentPurple/20 rounded-lg">
              <FaRobot className="text-accentPurple text-sm" />
            </div>
            <div className="bg-gray-800 p-3 rounded-2xl border border-gray-700">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-accentPurple rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-accentPurple rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                <div className="w-2 h-2 bg-accentPurple rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
              </div>
            </div>
          </motion.div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-700">
        <form onSubmit={handleSend} className="flex gap-2">
          <div className="flex-1 relative">
            <textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Escribe tu pregunta o pide ayuda..."
              className="w-full bg-gray-800 border border-gray-600 rounded-lg px-4 py-3 pr-12 text-light placeholder-gray-400 resize-none focus:outline-none focus:border-accentPurple focus:ring-1 focus:ring-accentPurple"
              rows={2}
              disabled={loading}
            />
            <button
              type="button"
              onClick={toggleRecording}
              className={cn(
                "absolute right-3 top-3 p-1 rounded-lg transition-colors",
                isRecording 
                  ? "text-accentRed hover:bg-accentRed/20" 
                  : "text-gray-400 hover:text-accentPurple hover:bg-accentPurple/20"
              )}
            >
              {isRecording ? <FaStop /> : <FaMicrophone />}
            </button>
          </div>
          <Button
            type="submit"
            variant="primary"
            size="sm"
            disabled={!inputValue.trim() || loading}
            className="px-4"
          >
            <FaPaperPlane />
          </Button>
        </form>
      </div>
    </motion.div>
  );
};

export default LabChat;

