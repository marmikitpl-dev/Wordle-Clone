const express = require('express');
const router = express.Router();

router.get('/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

// Example data route
router.get('/articles', (req, res) => {
  res.json({ articles: [] });
});

module.exports = router;
