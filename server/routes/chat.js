import express from 'express';

const router = express.Router();

// Middleware to verify token
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    console.log('❌ No token provided');
    return res.status(401).json({ error: 'No token provided' });
  }

  // Simple token check
  if (!token.startsWith('token_')) {
    console.log('❌ Invalid token format:', token);
    return res.status(401).json({ error: 'Invalid token' });
  }

  console.log('✅ Token verified:', token);
  next();
};

// Chat endpoint
router.post('/message', verifyToken, async (req, res) => {
  const { message, userName } = req.body;

  console.log('💬 Chat message received from:', userName, 'Message:', message);

  if (!message) {
    return res.status(400).json({ error: 'Message is required' });
  }

  try {
    // Simulated AI response
    const responses = [
      `I understand you're feeling that way. That's completely valid. Can you tell me more about what's on your mind?`,
      `That sounds challenging. I'm here to listen. What would help you feel better right now?`,
      `Thank you for sharing that with me. You're not alone in feeling this way. Let's talk through it.`,
      `I hear you. It's okay to feel whatever you're feeling. What's one thing that could make today a little better?`,
      `That takes courage to express. I appreciate you opening up. How can I support you?`
    ];

    const randomResponse = responses[Math.floor(Math.random() * responses.length)];

    const response = {
      success: true,
      reply: randomResponse,
      timestamp: new Date().toISOString()
    };

    console.log('📤 Response sent:', response.reply.substring(0, 50) + '...');
    res.json(response);
  } catch (error) {
    console.error('❌ Chat error:', error);
    res.status(500).json({ 
      error: 'Failed to process message',
      reply: "I'm having trouble connecting right now. Please try again later. 💙"
    });
  }
});

export default router;
