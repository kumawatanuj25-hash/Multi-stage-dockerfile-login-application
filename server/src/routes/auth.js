const router = require('express').Router();
const jwt = require('jsonwebtoken');
const db = require('../utils/db');
const password = require('../utils/password');
const auth = require('../middleware/auth');
const { jwtSecret, jwtExpiresIn } = require('../config/env');

router.post('/login', async (req, res) => {
  const { username, password: plain } = req.body || {};
  if (typeof username !== 'string' || typeof plain !== 'string' || !username || !plain) {
    return res.status(400).json({ message: 'username and password are required' });
  }

  const users = await db.read('users');
  const user = users.find((u) => u.username === username);
  if (!user || !password.verify(plain, user.passwordHash)) {
    return res.status(401).json({ message: 'Invalid username or password' });
  }

  const profile = { id: user.id, username: user.username, name: user.name };
  const token = jwt.sign(profile, jwtSecret, { expiresIn: jwtExpiresIn });
  res.json({ token, user: profile });
});

router.get('/me', auth, (req, res) => {
  const { id, username, name, exp } = req.user;
  res.json({ id, username, name, expiresAt: new Date(exp * 1000).toISOString() });
});

module.exports = router;
