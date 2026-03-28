import { motion } from 'framer-motion';

export default function Navbar() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    window.location.reload();
  };

  return (
    <nav className="bg-white/80 backdrop-blur-xl border-b border-blue-200/50 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <span className="text-3xl">💙</span>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            MindCare
          </h1>
        </div>

        <div className="flex items-center gap-6">
          <span className="text-gray-700 font-medium">Welcome, {user.name}! 👋</span>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleLogout}
            className="px-4 py-2 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
          >
            Sign Out
          </motion.button>
        </div>
      </div>
    </nav>
  );
}
