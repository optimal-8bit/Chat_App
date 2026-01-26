// routes/chat.js
const express = require('express');
const router = express.Router();

router.post('/', (req, res) => {
  res.json({ chat: [] });
});

router.get('/', (req, res) => {
  res.status(201).json(req.body);
});

module.exports = router;

