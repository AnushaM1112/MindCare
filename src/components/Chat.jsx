import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const API_URL = 'http://localhost:5000/api';

export default function Chat() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm MindCare AI, your personal mental health companion. 💙 How can I help you today?",
      sender: 'ai',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const messageIdRef = useRef(2);

  // Auto scroll to bottom with smooth behavior
  useEffect(() => {
    const timer = setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 0);
    return () => clearTimeout(timer);
  }, [messages, isTyping]);

  // Fetch AI response from backend
  const fetchAIResponse = async (userMessage) => {
    try {
      const token = localStorage.getItem('authToken');
      const response = await fetch(`${API_URL}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          message: userMessage,
          userName: user.name || 'Friend'
        })
      });

      if (!response.ok) throw new Error('Failed to get response');
      const data = await response.json();
      return data.response || data.message || getDefaultResponse(userMessage);
    } catch (error) {
      console.error('Error fetching AI response:', error);
      return getDefaultResponse(userMessage);
    }
  };

  // Fallback responses if API fails
  const getDefaultResponse = (userMessage) => {
    const message = userMessage.toLowerCase();
    
    const responses = {
      stress: [
        "I understand stress can be overwhelming. Have you tried deep breathing exercises? Try the 4-7-8 technique: breathe in for 4 counts, hold for 7, exhale for 8.",
        "Stress is your body's way of responding to demands. Let's work through this together. What specifically is causing you stress?",
        "Remember, it's okay to feel stressed. This is temporary. Would meditation or a short walk help you right now?"
      ],
      anxiety: [
        "Anxiety can feel like too much to handle, but you're not alone. I'm here to support you. What's making you anxious?",
        "When you feel anxious, try grounding techniques: Name 5 things you see, 4 you feel, 3 you hear, 2 you smell, 1 you taste.",
        "Anxiety often comes from worrying about the future. Let's focus on what you can control right now."
      ],
      happy: [
        "That's wonderful to hear! 😊 Celebrate these moments - they're important. What made you happy today?",
        "I'm so glad you're feeling happy! This is a great time to appreciate the good things.",
        "Your happiness matters! What can you do to maintain this positive feeling?"
      ],
      sad: [
        "I hear you. It's okay to feel sad sometimes. Sadness is a valid emotion. What's on your mind?",
        "When you're feeling down, remember these feelings are temporary. They will pass. Want to talk?",
        "You're not alone in this. I'm here to listen and support you. 💙"
      ],
      sleep: [
        "Sleep is crucial for your mental health! Try a consistent bedtime routine. No screens 30 min before bed.",
        "Trouble sleeping? Try relaxation techniques like progressive muscle relaxation or guided meditation.",
        "A good sleep schedule helps regulate mood and stress. What time do you usually go to bed?"
      ],
      exercise: [
        "Exercise is great for your mood! Even a 20-minute walk can make a difference. What activities do you enjoy?",
        "Physical activity releases endorphins that naturally improve mood. What do you like doing?",
        "Great thinking! Exercise combined with mindfulness is powerful for wellness."
      ],
      therapy: [
        "Professional therapy can really help. Many find it makes a real difference in mental health.",
        "Seeking professional support is a sign of strength. Would you like therapy recommendations?",
        "Therapy provides tools tailored to your needs. Have you considered reaching out?"
      ],
      friend: [
        "Social connection is important for wellness. How can we strengthen your relationships?",
        "Spending time with supportive people helps when struggling. Who can you reach out to?",
        "Meaningful relationships are key to good mental health. That's wonderful!"
      ]
    };

    // Check for keywords
    for (const [keyword, answers] of Object.entries(responses)) {
      if (message.includes(keyword)) {
        return answers[Math.floor(Math.random() * answers.length)];
      }
    }

    // Default responses
    const defaults = [
      `I appreciate you sharing that, ${user.name || 'friend'}. Can you tell me more about how that's affecting you?`,
      `That's really important. How are you feeling about this right now?`,
      `I understand. Taking things one step at a time makes them manageable. What would help you most?`,
      `Thank you for opening up. You're doing great by reaching out. What's your biggest concern?`,
      `That sounds challenging. Let's break this down together. What aspect concerns you most?`
    ];

    return defaults[Math.floor(Math.random() * defaults.length)];
  };

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userText = input.trim();
    const userMessage = {
      id: messageIdRef.current++,
      text: userText,
      sender: 'user',
      timestamp: new Date()
    };

    // Add user message
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);
    setIsTyping(true);

    try {
      // Fetch AI response
      const aiText = await fetchAIResponse(userText);
      
      // Add AI response
      const aiMessage = {
        id: messageIdRef.current++,
        text: aiText,
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      toast.error('Failed to send message');
    } finally {
      setLoading(false);
      setIsTyping(false);
      inputRef.current?.focus();
    }
  };

  return (
    <div className="h-screen bg-gradient-to-br from-green-50 via-blue-50 to-cyan-50 flex flex-col overflow-hidden">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 shadow-2xl p-6 flex-shrink-0"
      >
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <span className="text-4xl">💙</span>
            MindCare AI Companion
          </h1>
          <p className="text-emerald-100 text-sm mt-2">Your personal mental health support available 24/7</p>
        </div>
      </motion.div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 max-w-4xl mx-auto w-full">
        <AnimatePresence mode="popLayout">
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3, type: 'spring', stiffness: 100 }}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex gap-3 max-w-md ${msg.sender === 'user' ? '' : 'w-full'}`}>
                {msg.sender === 'ai' && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-3xl flex-shrink-0 mt-1"
                  >
                    🤖
                  </motion.div>
                )}

                <div className="flex flex-col gap-1 flex-1">
                  <motion.div
                    className={`px-5 py-3 rounded-2xl shadow-md backdrop-blur-sm transition-all ${
                      msg.sender === 'user'
                        ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-br-none'
                        : 'bg-white/95 text-gray-800 rounded-bl-none border border-emerald-200/50'
                    }`}
                    whileHover={{ scale: 1.02 }}
                  >
                    <p className="leading-relaxed break-words">{msg.text}</p>
                  </motion.div>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className={`text-xs px-2 ${msg.sender === 'user' ? 'text-right text-gray-500' : 'text-left text-gray-500'}`}
                  >
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </motion.p>
                </div>

                {msg.sender === 'user' && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-3xl flex-shrink-0 mt-1"
                  >
                    👤
                  </motion.div>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing Indicator */}
        <AnimatePresence>
          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex justify-start"
            >
              <div className="flex gap-3 items-center">
                <span className="text-3xl">🤖</span>
                <div className="bg-white/95 border border-emerald-200/50 px-5 py-3 rounded-2xl rounded-bl-none shadow-md">
                  <div className="flex gap-1 items-center">
                    <motion.div
                      animate={{ y: [0, -8, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity }}
                      className="w-2.5 h-2.5 bg-emerald-400 rounded-full"
                    />
                    <motion.div
                      animate={{ y: [0, -8, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0.15 }}
                      className="w-2.5 h-2.5 bg-teal-400 rounded-full"
                    />
                    <motion.div
                      animate={{ y: [0, -8, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0.3 }}
                      className="w-2.5 h-2.5 bg-cyan-400 rounded-full"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white/80 backdrop-blur-xl border-t border-emerald-200/50 p-6 flex-shrink-0 shadow-2xl"
      >
        <div className="max-w-4xl mx-auto">
          <div className="flex gap-3 items-center">
            <motion.input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter' && !loading && input.trim()) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
              placeholder="Share your thoughts, feelings, or ask for advice..."
              disabled={loading}
              className="flex-1 px-5 py-3 rounded-2xl bg-gradient-to-r from-emerald-50 to-cyan-50 border-2 border-emerald-200/70 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-300/30 text-gray-800 placeholder-gray-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              whileFocus={{ scale: 1.02 }}
            />
            <motion.button
              whileHover={{ scale: !loading && input.trim() ? 1.08 : 1 }}
              whileTap={{ scale: !loading && input.trim() ? 0.92 : 1 }}
              onClick={sendMessage}
              disabled={loading || !input.trim()}
              className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none flex items-center gap-2 flex-shrink-0"
            >
              {loading ? (
                <>
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  >
                    ⏳
                  </motion.span>
                </>
              ) : (
                <>
                  <span>Send</span>
                  <span>➤</span>
                </>
              )}
            </motion.button>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xs text-gray-600 mt-3 ml-2"
          >
            💡 Press Enter to send • Type freely to express yourself
          </motion.p>
        </div>
      </motion.div>
    </div>
  );
}
