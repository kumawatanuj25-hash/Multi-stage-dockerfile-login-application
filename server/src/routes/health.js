const router = require('express').Router();
const { nodeEnv } = require('../config/env');

router.get('/', (req, res) => {
  res.json({
    status: 'ok',
    environment: nodeEnv,
    uptime: Math.round(process.uptime()),
    timestamp: new Date().toISOString(),
  });
});

module.exports = router;
