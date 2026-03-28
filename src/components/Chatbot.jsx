import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { Send, MessageCircle, X, Minimize2, Maximize2 } from 'lucide-react';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm MindCare Assistant. How can I help you today? 💙",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const knowledgeBase = {
    'mental health': 'Mental health is just as important as physical health. It includes emotional, psychological, and social well-being. Taking care of your mental health can help you lead a happy and fulfilling life.',
    'depression': 'Depression is a mental health condition characterized by persistent sadness, loss of interest in activities, and difficulty in daily functioning. If you experience these symptoms, consider reaching out to a mental health professional.',
    'anxiety': 'Anxiety is characterized by persistent worry and fear. While some anxiety is normal, excessive anxiety can interfere with daily life. Professional help from a mental health specialist can be very beneficial.',
    'stress': 'Stress is your body\'s response to pressure. While some stress is normal, chronic stress can affect your health. Try relaxation techniques like meditation, deep breathing, or exercise.',
    'sleep': 'Good sleep is crucial for mental health. Aim for 7-9 hours of quality sleep. If you struggle with sleep, establish a regular bedtime routine and avoid screens before bed.',
    'exercise': 'Regular exercise is excellent for mental health! It releases endorphins, reduces stress, and improves mood. Try to exercise at least 30 minutes daily.',
    'doctor': 'For mental health concerns, you should see a Mental Health Doctor or Psychiatrist. A qualified mental health professional can provide comprehensive care and treatment.',
    'meditation': 'Meditation is a powerful practice for mental wellness. Even 10-15 minutes daily can reduce anxiety and improve focus. Try guided meditation apps or videos to get started.',
    'therapy': 'Therapy is a valuable tool for mental health. A therapist can help you understand your emotions, develop coping strategies, and work through challenges.',
    'breathing': 'Deep breathing exercises can help calm your nervous system. Try the 4-7-8 technique: Breathe in for 4 counts, hold for 7, exhale for 8. This can reduce anxiety instantly.',
    'social support': 'Social connections are vital for mental health. Spend time with loved ones, join communities, and don\'t hesitate to talk about your feelings.',
    'journal': 'Journaling helps process emotions and reduce stress. Write freely about your thoughts and feelings for at least 10 minutes daily.',
    'help': 'I can help you with information about mental health, depression, anxiety, stress management, and more. What would you like to know?',
    'hi': 'Hello! Welcome to MindCare Assistant. I\'m here to support your mental health journey. What would you like to discuss?',
    'hello': 'Hi there! 👋 I\'m MindCare Assistant. How can I help you today?',
    'thank': 'You\'re welcome! If you have any more questions about mental health or need support, I\'m always here to help. Take care! 💙'
  };

  const getDoctorRecommendation = (mood) => {
    const mentalHealthKeywords = ['depression', 'anxiety', 'stress', 'mental', 'illness', 'disorder', 'help', 'doctor'];
    const isMentalHealth = mentalHealthKeywords.some(keyword => mood.toLowerCase().includes(keyword));
    
    if (isMentalHealth) {
      return '\n\n👨‍⚕️ **Tip**: If you\'re experiencing persistent mental health concerns, please consult with a qualified mental health professional. They can provide proper diagnosis and treatment. Mental health is important—don\'t hesitate to seek professional help! 💙';
    }
    return '';
  };

  const generateBotResponse = (userMessage) => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Check knowledge base for keywords
    for (const [keyword, response] of Object.entries(knowledgeBase)) {
      if (lowerMessage.includes(keyword)) {
        return response + getDoctorRecommendation(userMessage);
      }
    }

    // Default responses for common patterns
    if (lowerMessage.includes('how are you')) {
      return 'I\'m doing great, thank you for asking! More importantly, how are *you* doing? I\'m here to support your mental health journey. 💙';
    }
    
    if (lowerMessage.includes('what can you do') || lowerMessage.includes('what can you help')) {
      return 'I can help you with:\n\n• Information about mental health conditions\n• Stress and anxiety management techniques\n• Sleep and lifestyle advice\n• When to seek professional help\n• General wellness and self-care tips\n\nFeel free to ask me anything related to mental wellness! 🌟';
    }

    if (lowerMessage.includes('bye') || lowerMessage.includes('goodbye')) {
      return 'Take care of yourself! Remember, mental health is important. If you need support, don\'t hesitate to reach out to a professional. See you soon! 👋💙';
    }

    return `That's a great question! While I can provide general mental health information, for personalized advice regarding "${userMessage.slice(0, 30)}...", please consider consulting with a mental health professional. They can provide guidance tailored to your specific situation. 💙\n\nIs there anything else I can help you with?`;
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    
    if (!inputValue.trim()) {
      toast.error('Please type a message');
      return;
    }

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setLoading(true);

    // Simulate bot thinking delay
    setTimeout(() => {
      const botResponse = generateBotResponse(inputValue);
      const botMessage = {
        id: messages.length + 2,
        text: botResponse,
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
      setLoading(false);
    }, 800);
  };

  return (
    <>
      {/* Floating Chat Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 z-40 w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full shadow-2xl flex items-center justify-center text-white hover:shadow-3xl transition-all hover:scale-110"
            title="Open MindCare Assistant"
          >
            <MessageCircle size={28} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-6 right-6 z-50 w-96 max-h-[600px] bg-white rounded-3xl shadow-2xl flex flex-col border border-gray-200"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-5 rounded-t-3xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <MessageCircle size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-lg">MindCare Assistant</h3>
                  <p className="text-xs text-blue-100">Always here to help 💙</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setIsMinimized(!isMinimized)}
                  className="hover:bg-white/20 p-2 rounded-lg transition"
                  title={isMinimized ? 'Maximize' : 'Minimize'}
                >
                  {isMinimized ? <Maximize2 size={18} /> : <Minimize2 size={18} />}
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="hover:bg-white/20 p-2 rounded-lg transition"
                  title="Close"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Messages */}
            {!isMinimized && (
              <>
                <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-gradient-to-b from-blue-50 to-white">
                  {messages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-xs px-4 py-3 rounded-2xl ${
                          message.sender === 'user'
                            ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-br-none'
                            : 'bg-gray-100 text-gray-800 rounded-bl-none'
                        }`}
                      >
                        <p className="text-sm whitespace-pre-wrap">{message.text}</p>
                        <p className={`text-xs mt-1 ${message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'}`}>
                          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                  {loading && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex gap-2 items-center"
                    >
                      <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                        <div className="flex gap-1">
                          <motion.div
                            animate={{ y: [0, -6, 0] }}
                            transition={{ duration: 0.6, repeat: Infinity }}
                            className="w-1.5 h-1.5 bg-gray-400 rounded-full"
                          />
                          <motion.div
                            animate={{ y: [0, -6, 0] }}
                            transition={{ duration: 0.6, repeat: Infinity, delay: 0.1 }}
                            className="w-1.5 h-1.5 bg-gray-400 rounded-full"
                          />
                          <motion.div
                            animate={{ y: [0, -6, 0] }}
                            transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                            className="w-1.5 h-1.5 bg-gray-400 rounded-full"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <form onSubmit={handleSendMessage} className="border-t border-gray-200 p-4 bg-white rounded-b-3xl">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      placeholder="Ask me anything... 💭"
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                      disabled={loading}
                    />
                    <button
                      type="submit"
                      disabled={loading || !inputValue.trim()}
                      className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-2 rounded-full hover:shadow-lg transition-all disabled:opacity-50"
                      title="Send"
                    >
                      <Send size={20} />
                    </button>
                  </div>
                </form>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
