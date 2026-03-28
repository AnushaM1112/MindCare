import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { Heart, TrendingUp, Award, Clock } from 'lucide-react';
import Chatbot from './Chatbot';
import Chat from './Chat';
import Quiz from './Quiz';
import FaceRecognition from './FaceRecognition';

const API_URL = 'http://localhost:5000/api';

export default function Dashboard() {
  const [moods, setMoods] = useState([]);
  const [selectedMoodDetails, setSelectedMoodDetails] = useState(null);
  const [activeTab, setActiveTab] = useState('home');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const moodOptions = [
    { emoji: '😄', label: 'Happy', color: 'from-yellow-400 to-yellow-500' },
    { emoji: '😌', label: 'Calm', color: 'from-green-400 to-green-500' },
    { emoji: '😔', label: 'Sad', color: 'from-blue-400 to-blue-500' },
    { emoji: '😰', label: 'Anxious', color: 'from-orange-400 to-orange-500' },
    { emoji: '😤', label: 'Angry', color: 'from-red-400 to-red-500' },
    { emoji: '😴', label: 'Tired', color: 'from-purple-400 to-purple-500' },
    { emoji: '😰', label: 'Overwhelmed', color: 'from-pink-400 to-pink-500' },
    { emoji: '😕', label: 'Confused', color: 'from-indigo-400 to-indigo-500' },
    { emoji: '🎯', label: 'Motivated', color: 'from-lime-400 to-lime-500' },
    { emoji: '😞', label: 'Lonely', color: 'from-cyan-400 to-cyan-500' },
    { emoji: '😌', label: 'Peaceful', color: 'from-teal-400 to-teal-500' },
    { emoji: '😲', label: 'Stressed', color: 'from-rose-400 to-rose-500' }
  ];

  const getMoodStats = () => {
    if (moods.length === 0) return null;
    const happyCount = moods.filter(m => m.label === 'Happy').length;
    const calmCount = moods.filter(m => m.label === 'Calm').length;
    const positiveCount = happyCount + calmCount;
    const percentage = Math.round((positiveCount / moods.length) * 100);
    return { totalMoods: moods.length, positiveCount, percentage };
  };

  const stats = getMoodStats();

  const recordMood = async (mood) => {
    setMoods([...moods, { ...mood, time: new Date().toLocaleTimeString() }]);
    toast.success(`Recorded: ${mood.label} 📝`);
    try {
      const response = await fetch(`${API_URL}/recommendations/${mood.label.toLowerCase()}`);
      const data = await response.json();
      if (data.success) {
        setSelectedMoodDetails(data.recommendation);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        {/* Tab Navigation */}
        <TabNav activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <HomeTab moods={moods} recordMood={recordMood} stats={stats} user={user} selectedMoodDetails={selectedMoodDetails} moodOptions={moodOptions} />
            </motion.div>
          )}

          {activeTab === 'chat' && (
            <motion.div
              key="chat"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl overflow-hidden"
            >
              <Chat />
            </motion.div>
          )}

          {activeTab === 'quiz' && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl overflow-hidden"
            >
              <Quiz />
            </motion.div>
          )}

          {activeTab === 'face' && (
            <motion.div
              key="face"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl overflow-hidden p-8"
            >
              <FaceRecognition />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Chatbot - Only on home tab */}
        {activeTab === 'home' && <Chatbot />}
      </motion.div>
    </div>
  );
}

// Home Tab Content
function HomeTab({ moods, recordMood, stats, user, selectedMoodDetails, moodOptions }) {
  return (
    <div className="space-y-8">
      {/* Welcome Card */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl shadow-2xl p-8 text-white">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold mb-2">Welcome back, {user.name}! 👋</h1>
            <p className="text-blue-100">How are you feeling today? Let's take care of your mental health together.</p>
          </div>
          {stats && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20"
            >
              <p className="text-white/80 text-sm font-semibold">Your Positivity Score</p>
              <p className="text-3xl font-bold text-yellow-300">{stats.percentage}%</p>
              <p className="text-white/70 text-xs mt-1">{stats.positiveCount} of {stats.totalMoods} positive</p>
            </motion.div>
          )}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg p-6 border border-white/20"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Check-ins</p>
              <p className="text-3xl font-bold text-blue-600 mt-2">{moods.length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
              <Heart size={24} className="text-blue-600" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg p-6 border border-white/20"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Streak Days</p>
              <p className="text-3xl font-bold text-green-600 mt-2">7</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
              <TrendingUp size={24} className="text-green-600" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg p-6 border border-white/20"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Goals Reached</p>
              <p className="text-3xl font-bold text-purple-600 mt-2">12</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <Award size={24} className="text-purple-600" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg p-6 border border-white/20"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Sessions</p>
              <p className="text-3xl font-bold text-orange-600 mt-2">24</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
              <Clock size={24} className="text-orange-600" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Mood Tracker */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="lg:col-span-2 bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg p-8 border border-white/20"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-6">How are you feeling?</h2>
          <div className="grid grid-cols-4 lg:grid-cols-6 gap-3">
            {moodOptions.map((mood, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => recordMood(mood)}
                className={`flex flex-col items-center p-3 rounded-xl bg-gradient-to-br ${mood.color} text-white shadow-lg hover:shadow-xl transition-all`}
              >
                <span className="text-2xl mb-1">{mood.emoji}</span>
                <span className="text-xs font-semibold text-center">{mood.label}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Today's Moods */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg p-8 border border-white/20"
        >
          <h3 className="text-lg font-bold text-gray-800 mb-4">Today's Moods</h3>
          <div className="space-y-3 max-h-80 overflow-y-auto">
            {moods.length === 0 ? (
              <p className="text-gray-400 text-sm">No moods recorded yet</p>
            ) : (
              moods.map((mood, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <span className="text-2xl">{mood.emoji}</span>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-700">{mood.label}</p>
                    <p className="text-xs text-gray-500">{mood.time}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </motion.div>
      </div>

      {/* Professional Help & Resources */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-3xl shadow-2xl p-8 text-white"
      >
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-2xl font-bold mb-3">💬 Need Support?</h3>
            <p className="text-white/90 mb-4">If you're experiencing persistent mental health concerns, don't hesitate to reach out to a qualified mental health professional.</p>
            <div className="bg-white/20 backdrop-blur-md rounded-xl p-4 border border-white/30">
              <p className="font-semibold mb-2">💡 Professional Support Includes:</p>
              <ul className="text-sm space-y-1">
                <li>✓ Individual Therapy & Counseling</li>
                <li>✓ Mental Health Assessments</li>
                <li>✓ Coping Strategies & Support</li>
                <li>✓ Crisis Management Resources</li>
              </ul>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-purple-600 px-6 py-3 rounded-xl font-bold shadow-lg hover:shadow-xl whitespace-nowrap"
          >
            Learn More
          </motion.button>
        </div>
      </motion.div>

      {/* Recommendations */}
      {selectedMoodDetails && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg p-8 border border-white/20"
        >
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Recommendations for you</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl">
              <p className="font-bold text-blue-900 mb-2">💭 How you're feeling:</p>
              <p className="text-gray-700">{selectedMoodDetails.description}</p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl">
              <p className="font-bold text-green-900 mb-2">✨ Activities to try:</p>
              <p className="text-gray-700">{selectedMoodDetails.activities}</p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl">
              <p className="font-bold text-purple-900 mb-2">📚 Recommended reading:</p>
              <p className="text-gray-700">{selectedMoodDetails.books}</p>
            </div>
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-xl">
              <p className="font-bold text-orange-900 mb-2">👨‍⚕️ Doctor recommendations:</p>
              <p className="text-gray-700">{selectedMoodDetails.doctorSuggestion}</p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}

// Tab Navigation Component
function TabNav({ activeTab, setActiveTab }) {
  const tabs = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'face', label: 'Face Emotion', icon: '😊' },
    { id: 'chat', label: 'AI Chat', icon: '💬' },
    { id: 'quiz', label: 'Quiz', icon: '🧠' },
  ];

  return (
    <div className="flex gap-2 mb-8 flex-wrap">
      {tabs.map((tab) => (
        <motion.button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition-all ${
            activeTab === tab.id
              ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg'
              : 'bg-white/80 text-gray-700 border-2 border-gray-200 hover:border-emerald-300'
          }`}
        >
          <span>{tab.icon}</span>
          {tab.label}
        </motion.button>
      ))}
    </div>
  );
}
