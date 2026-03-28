import express from 'express';

const router = express.Router();

// Mock user database
const users = new Map();
const sessions = new Map();

// Pre-populate with demo user
users.set('demo@mindcare.com', {
  email: 'demo@mindcare.com',
  password: 'demo123456',
  name: 'Demo User',
  id: 'demo-user-1'
});

// Register
router.post('/register', (req, res) => {
  const { email, password, name } = req.body;

  // Validation
  if (!email || !password || !name) {
    return res.status(400).json({ error: 'All fields are required' });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters' });
  }
  if (!email.includes('@')) {
    return res.status(400).json({ error: 'Invalid email format' });
  }

  if (users.has(email)) {
    return res.status(400).json({ error: 'User already exists' });
  }

  const userId = Date.now().toString();
  const token = 'token_' + userId;
  
  users.set(email, { email, password, name, id: userId });
  sessions.set(token, { email, id: userId });

  console.log('✅ User registered:', email);

  res.json({
    success: true,
    token,
    user: { email, name, id: userId }
  });
});

// Login
router.post('/login', (req, res) => {
  const { email, password } = req.body;

  // Validation
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  const user = users.get(email);

  if (!user || user.password !== password) {
    console.log('❌ Login failed for:', email, 'Users available:', Array.from(users.keys()));
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const token = 'token_' + user.id;
  sessions.set(token, { email, id: user.id });

  console.log('✅ User logged in:', email);

  res.json({
    success: true,
    token,
    user: { email: user.email, name: user.name, id: user.id }
  });
});

// Verify token
router.get('/verify', (req, res) => {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }

  const session = sessions.get(token);
  if (!session) {
    return res.status(401).json({ error: 'Invalid token' });
  }

  const user = users.get(session.email);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  res.json({
    success: true,
    user: { email: user.email, name: user.name, id: user.id }
  });
});

export default router;
