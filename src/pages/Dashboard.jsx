import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useUser } from '../hooks/useUser';
import { useMoods } from '../hooks/useMoods';
import MoodChart from './MoodChart';
import { Brain, Heart, TrendingUp } from 'lucide-react';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user } = useUser();
  const { moods, logMood } = useMoods();
  const [selectedMood, setSelectedMood] = useState(null);

  const moodsConfig = [
    { id: 'happy', emoji: '😊', label: 'Great', color: 'from-green-400 to-green-500' },
    { id: 'neutral', emoji: '😐', label: 'Okay', color: 'from-yellow-400 to-yellow-500' },
    { id: 'sad', emoji: '😔', label: 'Down', color: 'from-orange-400 to-orange-500' },
    { id: 'anxious', emoji: '😰', label: 'Anxious', color: 'from-red-400 to-red-500' },
    { id: 'angry', emoji: '😡', label: 'Frustrated', color: 'from-rose-400 to-rose-500' }
  ];

  const handleMoodSelect = async (mood) => {
    setSelectedMood(mood.id);
    await logMood(mood.id);
    toast.success(`Thanks for sharing! ${mood.emoji}`);
  };

  const quotes = [
    "You are enough just as you are.",
    "One small positive thought in the morning can change your whole day.",
    "The only way out is through.",
    "Progress, not perfection.",
    "You’ve survived 100% of your worst days.",
    "Breathe. This is just a chapter, not the whole story."
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-calm-50 p-6">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-6xl mx-auto"
      >
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary-600 via-purple-600 to-calm-600 bg-clip-text text-transparent mb-4">
            Welcome back, {user?.email?.split('@')[0]} 👋
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            How are you feeling today?
          </p>
        </div>

        {/* Mood Selection */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-16 max-w-4xl mx-auto"
        >
          {moodsConfig.map((mood) => (
            <motion.button
              key={mood.id}
              className={`mood-btn ${selectedMood === mood.id ? 'scale-110 shadow-2xl border-white/50' : ''} bg-gradient-to-br ${mood.color} text-white shadow-xl`}
              onClick={() => handleMoodSelect(mood)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="text-4xl mb-2">{mood.emoji}</span>
              <span>{mood.label}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* Stats & Quote */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-card p-8 text-center"
          >
            <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-2">{moods.length}</h3>
            <p className="text-gray-600">Moods Logged</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="glass-card p-8 lg:col-span-2"
          >
            <blockquote className="text-2xl font-medium italic text-gray-700">
              "{quotes[Math.floor(Math.random() * quotes.length)]}"
            </blockquote>
          </motion.div>
        </div>

        {/* Mood Chart */}
        {moods.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="glass-card p-8"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
              <Heart className="w-8 h-8 text-calm-500" />
              Your Mood Journey
            </h2>
            <MoodChart moods={moods} />
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default Dashboard;