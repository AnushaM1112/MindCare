import express from 'express';

const router = express.Router();

// Comprehensive mood data with descriptions and recommendations
const moodRecommendations = {
  happy: {
    emoji: '😄',
    description: 'You\'re feeling joyful and positive! This is a great emotional state.',
    activities: [
      'Share your happiness with friends or family',
      'Try a new hobby or activity you enjoy',
      'Go for a walk in nature and enjoy the beauty around you',
      'Help someone else and spread positivity',
      'Dance to your favorite music',
      'Plan a fun outing or adventure'
    ],
    books: [
      '"The Happiness Project" by Gretchen Rubin',
      '"Positive Psychology" by Martin Seligman',
      '"The Joy of Living" by Yongey Mingyur Rinpoche',
      '"Atomic Habits" by James Clear'
    ],
    doctors: [],
    tips: 'Continue doing what makes you happy. Document these moments to recall during difficult times.'
  },
  calm: {
    emoji: '😌',
    description: 'You\'re in a peaceful and relaxed state. This is perfect for reflection and growth.',
    activities: [
      'Practice meditation or mindfulness',
      'Read a good book in a comfortable space',
      'Try yoga or gentle stretching',
      'Listen to calming music or nature sounds',
      'Journal your thoughts and feelings',
      'Spend time in nature'
    ],
    books: [
      '"The Mindful Way Through Anxiety" by Susan M. Orsillo',
      '"Peace is Every Step" by Thich Nhat Hanh',
      '"The Art of Happiness" by Dalai Lama',
      '"10% Happier" by Dan Harris'
    ],
    doctors: [],
    tips: 'Maintain this calm state by practicing regular meditation and mindfulness exercises.'
  },
  sad: {
    emoji: '😔',
    description: 'You\'re experiencing sadness. It\'s normal to feel this way, and it\'s important to acknowledge these emotions.',
    activities: [
      'Talk to someone you trust about your feelings',
      'Engage in creative expression like art or music',
      'Take a warm bath or shower',
      'Do light exercise like walking',
      'Spend time with supportive people',
      'Practice self-compassion and be kind to yourself'
    ],
    books: [
      '"Feeling Good" by David D. Burns',
      '"The Noonday Demon" by Andrew Solomon',
      '"Permission to Feel" by Marc Brackett',
      '"When Things Fall Apart" by Pema Chödrön'
    ],
    doctors: [
      'Psychiatrist - for comprehensive mental health evaluation',
      'Therapist/Counselor - for talk therapy and support',
      'Clinical Psychologist - for psychological assessment and treatment'
    ],
    tips: 'If sadness persists for more than 2 weeks, please consider reaching out to a mental health professional.'
  },
  anxious: {
    emoji: '😰',
    description: 'You\'re experiencing anxiety. This is a common feeling, and there are effective ways to manage it.',
    activities: [
      'Practice deep breathing exercises (4-7-8 technique)',
      'Do progressive muscle relaxation',
      'Exercise or go for a run',
      'Practice grounding techniques (5-4-3-2-1 method)',
      'Limit caffeine and sugar intake',
      'Establish a consistent sleep schedule'
    ],
    books: [
      '"Hope and Help for Your Nerves" by Claire Weekes',
      '"The Anxiety Workbook" by David Clark',
      '"Dare" by Barry McDonagh',
      '"The Body Keeps the Score" by Bessel van der Kolk'
    ],
    doctors: [
      'Anxiety Specialist - for anxiety disorders',
      'Psychiatrist - for medication evaluation if needed',
      'Cognitive Behavioral Therapist (CBT) - highly effective for anxiety'
    ],
    tips: 'Regular exercise, adequate sleep, and mindfulness can significantly reduce anxiety.'
  },
  angry: {
    emoji: '😤',
    description: 'You\'re experiencing anger. This is a valid emotion that needs healthy expression and management.',
    activities: [
      'Physical exercise like boxing or running',
      'Write down what\'s making you angry',
      'Practice the 5-4-3-2-1 grounding technique',
      'Take a cold shower',
      'Punch a pillow or punching bag',
      'Practice assertive communication'
    ],
    books: [
      '"Anger: Wisdom for Cooling the Flames" by Thich Nhat Hanh',
      '"The Anger Workbook" by Ronald T. Potter-Efron',
      '"Emotional Intelligence" by Daniel Goleman',
      '"Nonviolent Communication" by Marshall B. Rosenberg'
    ],
    doctors: [
      'Therapist specializing in anger management',
      'Life Coach - for constructive coping strategies',
      'Psychiatrist - if anger is affecting daily functioning'
    ],
    tips: 'Channel your anger productively through exercise or creative outlets. Practice pause before reaction.'
  },
  tired: {
    emoji: '😴',
    description: 'You\'re experiencing fatigue. Rest and recovery are essential for your well-being.',
    activities: [
      'Get quality sleep (7-9 hours)',
      'Take a nap (20-30 minutes)',
      'Practice relaxation techniques',
      'Reduce screen time before bed',
      'Eat nutritious food and stay hydrated',
      'Take a day off if possible'
    ],
    books: [
      '"Why We Sleep" by Matthew Walker',
      '"The Sleep Solution" by W. Chris Winter',
      '"Fatigue: What You Need to Know" by Dr. David Servan-Schreiber',
      '"Steal Like an Artist" by Austin Kleon'
    ],
    doctors: [
      'Sleep Specialist - for sleep disorders',
      'General Physician - to check for underlying conditions like anemia or thyroid issues',
      'Nutritionist - to optimize diet for energy'
    ],
    tips: 'Establish a consistent sleep schedule. If fatigue persists, consult a healthcare provider.'
  }
};

// Get recommendations for a specific mood
router.get('/:mood', (req, res) => {
  const mood = req.params.mood.toLowerCase();
  const recommendation = moodRecommendations[mood];

  if (!recommendation) {
    return res.status(404).json({ 
      error: 'Mood not found',
      availableMoods: Object.keys(moodRecommendations)
    });
  }

  res.json({
    success: true,
    mood,
    recommendation
  });
});

// Get all recommendations
router.get('/', (req, res) => {
  res.json({
    success: true,
    recommendations: moodRecommendations
  });
});

export default router;
