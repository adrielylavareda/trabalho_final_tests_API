const express = require('express');
const auth = require('../middleware/auth');
const store = require('../data/store');

const router = express.Router();

// All routes here require auth
router.use(auth);

// Create item
router.post('/', (req, res) => {
  const { name, description } = req.body || {};
  if (!name) return res.status(400).json({ error: 'name é obrigatório' });

  const item = { id: Date.now().toString(), ownerId: req.user.id, name, description: description || '' };
  store.items.push(item);
  res.status(201).json(item);
});

// List items
router.get('/', (req, res) => {
  const items = store.items.filter(i => i.ownerId === req.user.id);
  res.json(items);
});

// Get by id
router.get('/:id', (req, res) => {
  const item = store.items.find(i => i.id === req.params.id && i.ownerId === req.user.id);
  if (!item) return res.status(404).json({ error: 'Item não encontrado' });
  res.json(item);
});

// Update
router.put('/:id', (req, res) => {
  const item = store.items.find(i => i.id === req.params.id && i.ownerId === req.user.id);
  if (!item) return res.status(404).json({ error: 'Item não encontrado' });
  const { name, description } = req.body || {};
  if (name) item.name = name;
  if (description) item.description = description;
  res.json(item);
});

// Delete
router.delete('/:id', (req, res) => {
  const idx = store.items.findIndex(i => i.id === req.params.id && i.ownerId === req.user.id);
  if (idx === -1) return res.status(404).json({ error: 'Item não encontrado' });
  const removed = store.items.splice(idx, 1)[0];
  res.json({ ok: true, removed });
});

module.exports = router;
