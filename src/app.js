const express = require('express');
const bodyParser = require('body-parser');
const authRoutes = require('./routes/auth');
const itemsRoutes = require('./routes/items');

const app = express();
app.use(bodyParser.json());

app.use('/auth', authRoutes);
app.use('/items', itemsRoutes);

app.get('/', (req, res) => res.json({ ok: true, message: 'API rodando' }));

module.exports = app;
