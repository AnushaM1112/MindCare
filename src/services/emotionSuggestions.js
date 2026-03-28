// Emotion-based suggestions and activities
export const emotionSuggestions = {
  happy: {
    emoji: '😄',
    primaryColor: 'from-yellow-400 to-yellow-500',
    suggestions: [
      'Share your happiness with someone you care about',
      'Celebrate this moment - you deserve it!',
      'Capture this feeling in a journal or photo',
      'Use this energy to tackle something you\'ve been putting off'
    ],
    activities: [
      {
        title: 'Share Joy',
        description: 'Call a friend or family member and share what made you happy',
        duration: '10-15 mins',
        icon: '📞'
      },
      {
        title: 'Dance or Move',
        description: 'Put on your favorite upbeat song and dance',
        duration: '5-10 mins',
        icon: '💃'
      },
      {
        title: 'Create Something',
        description: 'Paint, draw, write, or create something while you feel inspired',
        duration: '15-30 mins',
        icon: '🎨'
      }
    ]
  },
  sad: {
    emoji: '😔',
    primaryColor: 'from-blue-400 to-blue-500',
    suggestions: [
      'It\'s okay to feel sad - emotions are temporary',
      'Reach out to someone you trust',
      'Do something comforting that brings you peace',
      'Remember: this feeling will pass'
    ],
    activities: [
      {
        title: 'Guided Meditation',
        description: 'Listen to a calming meditation to ease your mind',
        duration: '10-20 mins',
        icon: '🧘'
      },
      {
        title: 'Warm Comfort',
        description: 'Make a warm drink (tea/coffee) and wrap up in comfort',
        duration: '10 mins',
        icon: '☕'
      },
      {
        title: 'Journaling',
        description: 'Write down your feelings to process them',
        duration: '15-20 mins',
        icon: '📔'
      },
      {
        title: 'Watch Comfort Content',
        description: 'Watch your favorite comedy or heartwarming show',
        duration: '20-30 mins',
        icon: '📺'
      }
    ]
  },
  angry: {
    emoji: '😤',
    primaryColor: 'from-red-400 to-red-500',
    suggestions: [
      'Take deep breaths to calm your nervous system',
      'Channel this energy into something productive',
      'Get distance from the situation temporarily',
      'Express your feelings in a healthy way'
    ],
    activities: [
      {
        title: 'Physical Exercise',
        description: 'Go for a run, hit the gym, or do intense workout',
        duration: '20-30 mins',
        icon: '🏃'
      },
      {
        title: 'Box or Punch Bag',
        description: 'Release anger through boxing or punching',
        duration: '10-15 mins',
        icon: '🥊'
      },
      {
        title: 'Cold Water Splash',
        description: 'Splash cold water on your face to reset',
        duration: '2-3 mins',
        icon: '💦'
      },
      {
        title: 'Scream Therapy',
        description: 'Go somewhere private and let it out with a good scream',
        duration: '5 mins',
        icon: '📢'
      }
    ]
  },
  anxious: {
    emoji: '😰',
    primaryColor: 'from-orange-400 to-orange-500',
    suggestions: [
      'Ground yourself in the present moment',
      'Practice breathing exercises to calm your mind',
      'Break tasks into smaller, manageable steps',
      'Remember: most worries don\'t actually happen'
    ],
    activities: [
      {
        title: '4-7-8 Breathing',
        description: 'Breathe in for 4, hold for 7, exhale for 8',
        duration: '5-10 mins',
        icon: '🌬️'
      },
      {
        title: 'Grounding Technique (5-4-3-2-1)',
        description: 'Notice 5 things you see, 4 you touch, 3 you hear, 2 you smell, 1 you taste',
        duration: '5 mins',
        icon: '🌍'
      },
      {
        title: 'Gentle Yoga',
        description: 'Practice easy yoga poses to ease tension',
        duration: '15-20 mins',
        icon: '🧘‍♀️'
      },
      {
        title: 'Listen to Calm Music',
        description: 'Play relaxing instrumental or ambient music',
        duration: '15-20 mins',
        icon: '🎵'
      }
    ]
  },
  depressed: {
    emoji: '😞',
    primaryColor: 'from-gray-600 to-gray-700',
    suggestions: [
      'Your feelings are valid - depression is a real condition',
      'Consider reaching out to someone - talking helps',
      'Take small steps - even tiny actions count',
      'Professional help is always an option',
      'You are not alone in this journey'
    ],
    activities: [
      {
        title: 'Talk to Someone',
        description: 'Reach out to a friend, family, or professional counselor',
        duration: '15-30 mins',
        icon: '🤝'
      },
      {
        title: 'Sunlight Exposure',
        description: 'Spend time in natural sunlight for vitamin D',
        duration: '10-15 mins',
        icon: '☀️'
      },
      {
        title: 'Gentle Walk',
        description: 'Take a slow walk, no need to rush',
        duration: '15-20 mins',
        icon: '🚶'
      },
      {
        title: 'Self-Compassion Practice',
        description: 'Practice being kind to yourself like to a dear friend',
        duration: '10 mins',
        icon: '💜'
      },
      {
        title: 'Simple Task',
        description: 'Do one small thing (make bed, drink water, etc.)',
        duration: '5 mins',
        icon: '✅'
      }
    ]
  },
  calm: {
    emoji: '😌',
    primaryColor: 'from-green-400 to-green-500',
    suggestions: [
      'Maintain this peaceful state by continuing what you\'re doing',
      'Use this clarity to reflect or plan',
      'Share your calmness with others around you',
      'Build on this foundation throughout your day'
    ],
    activities: [
      {
        title: 'Mindful Meditation',
        description: 'Continue meditating to deepen your calm state',
        duration: '10-20 mins',
        icon: '🧘'
      },
      {
        title: 'Reading',
        description: 'Read something inspiring or enjoyable',
        duration: '20-30 mins',
        icon: '📚'
      },
      {
        title: 'Nature Time',
        description: 'Sit outside and enjoy nature',
        duration: '15-20 mins',
        icon: '🌿'
      }
    ]
  },
  stressed: {
    emoji: '😲',
    primaryColor: 'from-rose-400 to-rose-500',
    suggestions: [
      'Identify what\'s causing the stress - write it down',
      'Break problems into manageable pieces',
      'Take regular breaks to decompress',
      'Remember: you\'ve handled tough situations before'
    ],
    activities: [
      {
        title: 'Progressive Muscle Relaxation',
        description: 'Tense and release each muscle group',
        duration: '10-15 mins',
        icon: '💪'
      },
      {
        title: 'Warm Bath',
        description: 'Take a relaxing warm bath with soft music',
        duration: '20-30 mins',
        icon: '🛁'
      },
      {
        title: 'Break Time',
        description: 'Step away from the stressor, take a real break',
        duration: '10-15 mins',
        icon: '⏸️'
      },
      {
        title: 'Talk It Out',
        description: 'Share your stress with someone trustworthy',
        duration: '15-20 mins',
        icon: '💬'
      }
    ]
  },
  neutral: {
    emoji: '😐',
    primaryColor: 'from-gray-400 to-gray-500',
    suggestions: [
      'How are you really feeling underneath?',
      'Take a moment to check in with yourself',
      'Consider what might help you feel better',
      'Small positive actions can shift your mood'
    ],
    activities: [
      {
        title: 'Self-Reflection',
        description: 'Think about your day and how you\'re doing',
        duration: '5-10 mins',
        icon: '🤔'
      },
      {
        title: 'Hydrate',
        description: 'Drink a glass of water and check in',
        duration: '2 mins',
        icon: '💧'
      },
      {
        title: 'Stretch',
        description: 'Do some light stretching',
        duration: '5-10 mins',
        icon: '🤸'
      }
    ]
  }
};

export const getEmotionSuggestion = (emotion) => {
  const normalizedEmotion = emotion.toLowerCase().trim();
  
  // Map various emotion names to our suggestion categories
  const emotionMap = {
    'happy': 'happy',
    'sad': 'sad',
    'angry': 'angry',
    'anxious': 'anxious',
    'scared': 'anxious',
    'fear': 'anxious',
    'depressed': 'depressed',
    'disgusted': 'angry',
    'calm': 'calm',
    'peaceful': 'calm',
    'stressed': 'stressed',
    'neutral': 'neutral',
    'surprised': 'neutral'
  };
  
  const mappedEmotion = emotionMap[normalizedEmotion] || 'neutral';
  return emotionSuggestions[mappedEmotion] || emotionSuggestions.neutral;
};
