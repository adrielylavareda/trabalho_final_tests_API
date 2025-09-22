const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const store = require('../data/store');

const router = express.Router();
const secret = process.env.JWT_SECRET || 'secret_dev';

function generateToken(payload) {
  return jwt.sign(payload, secret, { expiresIn: '1h' });
}

// Register
router.post('/register', async (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) return res.status(400).json({ error: 'username e password são obrigatórios' });

  const exists = store.users.find(u => u.username === username);
  if (exists) return res.status(409).json({ error: 'Usuário já existe' });

  const salt = await bcrypt.genSalt(8);
  const passwordHash = await bcrypt.hash(password, salt);
  const user = { id: Date.now().toString(), username, passwordHash };
  store.users.push(user);

  const token = generateToken({ id: user.id, username: user.username });
  res.status(201).json({ id: user.id, username: user.username, token });
});

// Login
router.post('/login', async (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) return res.status(400).json({ error: 'username e password são obrigatórios' });

  const user = store.users.find(u => u.username === username);
  if (!user) return res.status(401).json({ error: 'Credenciais inválidas' });

  const match = await bcrypt.compare(password, user.passwordHash);
  if (!match) return res.status(401).json({ error: 'Credenciais inválidas' });

  const token = generateToken({ id: user.id, username: user.username });
  res.json({ token });
});

module.exports = router;
