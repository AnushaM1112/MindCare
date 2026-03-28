import { motion } from 'framer-motion';
import { BookOpen, Heart, AlertCircle } from 'lucide-react';

export default function Resources() {
  const resources = [
    {
      title: 'Understanding Depression',
      description: 'Learn about symptoms, causes, and evidence-based treatments for depression.',
      icon: '🧠',
      color: 'from-blue-100 to-blue-200'
    },
    {
      title: 'Anxiety Management',
      description: 'Techniques and strategies to manage anxiety disorders effectively.',
      icon: '🌬️',
      color: 'from-purple-100 to-purple-200'
    },
    {
      title: 'Stress Relief',
      description: 'Practical tips and exercises to reduce daily stress and build resilience.',
      icon: '😌',
      color: 'from-green-100 to-green-200'
    },
    {
      title: 'Sleep Better',
      description: 'Comprehensive guide to improving sleep quality and treating insomnia.',
      icon: '😴',
      color: 'from-indigo-100 to-indigo-200'
    },
    {
      title: 'Meditation Guide',
      description: 'Step-by-step meditation techniques for mental clarity and peace.',
      icon: '🧘',
      color: 'from-pink-100 to-pink-200'
    },
    {
      title: 'Crisis Support',
      description: 'Immediate help and support for mental health emergencies.',
      icon: '🆘',
      color: 'from-red-100 to-red-200'
    }
  ];

  const selfCareTools = [
    {
      title: 'Daily Journaling',
      icon: '📔',
      tips: ['Write freely for 10-15 minutes daily', 'Express your emotions without judgment', 'Track patterns and triggers'],
      color: 'from-yellow-50 to-yellow-100'
    },
    {
      title: 'Mindfulness Meditation',
      icon: '🧘‍♀️',
      tips: ['Start with 5-10 minutes daily', 'Focus on your breath', 'Use guided apps for support'],
      color: 'from-cyan-50 to-cyan-100'
    },
    {
      title: 'Physical Activity',
      icon: '🏃',
      tips: ['Exercise 30 minutes daily', 'Try yoga or walking', 'Join group activities for motivation'],
      color: 'from-green-50 to-green-100'
    },
    {
      title: 'Social Connection',
      icon: '👥',
      tips: ['Spend time with loved ones', 'Join community groups', 'Share your feelings openly'],
      color: 'from-pink-50 to-pink-100'
    }
  ];

  const mentalHealthTips = [
    {
      category: 'Sleep Health',
      tips: [
        'Maintain consistent sleep schedule',
        'Avoid screens 1 hour before bed',
        'Keep bedroom cool and dark',
        'Aim for 7-9 hours nightly'
      ]
    },
    {
      category: 'Nutrition',
      tips: [
        'Eat balanced meals regularly',
        'Stay hydrated throughout the day',
        'Limit caffeine and sugar',
        'Include omega-3 rich foods'
      ]
    },
    {
      category: 'Stress Management',
      tips: [
        'Practice deep breathing exercises',
        'Take regular breaks',
        'Set healthy boundaries',
        'Engage in hobbies you enjoy'
      ]
    }
  ];

  const crisisResources = [
    {
      name: 'National Crisis Helpline',
      description: 'Available 24/7 for immediate mental health support',
      availability: '24/7',
      icon: '📞'
    },
    {
      name: 'Mental Health Counseling',
      description: 'Professional counseling services available online and offline',
      availability: 'Varies',
      icon: '💬'
    },
    {
      name: 'Community Support Groups',
      description: 'Connect with others facing similar challenges',
      availability: 'Weekly',
      icon: '👫'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Mental Health Resources
          </h1>
          <p className="text-xl text-gray-600">
            Comprehensive information and support for your mental wellbeing
          </p>
        </div>

        {/* Learning Resources */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-3">
            <BookOpen size={32} className="text-blue-600" />
            Learning Resources
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resources.map((resource, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className={`bg-gradient-to-br ${resource.color} rounded-2xl shadow-lg p-6 border border-white/30 hover:shadow-xl transition-all`}
              >
                <div className="text-4xl mb-3">{resource.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{resource.title}</h3>
                <p className="text-gray-600">{resource.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Self-Care Tools */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-3">
            <Heart size={32} className="text-pink-600" />
            Self-Care Tools & Practices
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {selfCareTools.map((tool, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                className={`bg-gradient-to-br ${tool.color} rounded-2xl shadow-lg p-6 border border-white/30 hover:shadow-xl transition-all`}
              >
                <div className="text-3xl mb-3">{tool.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">{tool.title}</h3>
                <ul className="space-y-2">
                  {tool.tips.map((tip, tidx) => (
                    <li key={tidx} className="flex items-start gap-2 text-gray-700">
                      <span className="text-green-600 font-bold mt-0.5">✓</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mental Health Tips */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Wellness Tips</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mentalHealthTips.map((section, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-lg p-6 border border-white/20 hover:shadow-xl transition-all"
              >
                <h3 className="text-xl font-bold text-gray-800 mb-4">{section.category}</h3>
                <ul className="space-y-3">
                  {section.tips.map((tip, tidx) => (
                    <li key={tidx} className="flex items-start gap-3">
                      <span className="text-purple-600 font-bold text-lg mt-0.5">•</span>
                      <span className="text-gray-700">{tip}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Crisis Resources */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 flex items-center gap-3">
            <AlertCircle size={32} className="text-red-600" />
            Crisis & Emergency Support
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {crisisResources.map((resource, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl shadow-lg p-6 border border-red-200 hover:shadow-xl transition-all"
              >
                <div className="text-4xl mb-3">{resource.icon}</div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">{resource.name}</h3>
                <p className="text-gray-600 mb-3">{resource.description}</p>
                <div className="flex items-center gap-2 text-orange-600 font-semibold">
                  <span>⏰ {resource.availability}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* General Advice */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-3xl shadow-2xl p-8 text-white"
        >
          <h3 className="text-2xl font-bold mb-4">💙 Remember</h3>
          <ul className="space-y-2 text-lg">
            <li>✓ Your mental health matters as much as your physical health</li>
            <li>✓ Seeking help is a sign of strength, not weakness</li>
            <li>✓ Recovery is a journey, not a destination</li>
            <li>✓ You are not alone in your struggles</li>
            <li>✓ Professional support can make a real difference</li>
          </ul>
        </motion.div>
      </motion.div>
    </div>
  );
}
