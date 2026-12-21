const router = require('express').Router();
const db = require('../utils/db');
const auth = require('../middleware/auth');

router.get('/', auth, async (req, res) => {
  const items = await db.read('items');
  const categories = {};
  for (const item of items) categories[item.category] = (categories[item.category] || 0) + 1;
  res.json({
    totalItems: items.length,
    totalValue: items.reduce((sum, i) => sum + i.price, 0),
    categories,
  });
});

module.exports = router;
