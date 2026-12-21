const router = require('express').Router();
const db = require('../utils/db');
const auth = require('../middleware/auth');

router.get('/', auth, async (req, res) => {
  const items = await db.read('items');
  res.json({ count: items.length, items });
});

module.exports = router;
