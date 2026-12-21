const router = require('express').Router();
const db = require('../utils/db');
const auth = require('../middleware/auth');
const httpError = require('../utils/httpError');

router.use(auth);

function parseItem(body) {
  const { name, category, price } = body || {};
  if (typeof name !== 'string' || !name.trim()) throw httpError(400, 'name is required');
  if (typeof category !== 'string' || !category.trim()) throw httpError(400, 'category is required');
  if (typeof price !== 'number' || !Number.isFinite(price) || price < 0) {
    throw httpError(400, 'price must be a number of 0 or more');
  }
  return { name: name.trim(), category: category.trim(), price };
}

function indexOf(items, id) {
  const index = items.findIndex((i) => i.id === Number(id));
  if (index === -1) throw httpError(404, 'Item not found');
  return index;
}

router.get('/', async (req, res) => {
  const search = String(req.query.search || '').toLowerCase();
  const all = await db.read('items');
  const items = all.filter((i) => `${i.name} ${i.category}`.toLowerCase().includes(search));
  res.json({ count: items.length, items });
});

router.get('/:id', async (req, res) => {
  const items = await db.read('items');
  res.json(items[indexOf(items, req.params.id)]);
});

router.post('/', async (req, res) => {
  const fields = parseItem(req.body);
  const item = await db.update('items', (items) => {
    const created = { id: Math.max(0, ...items.map((i) => i.id)) + 1, ...fields };
    items.push(created);
    return created;
  });
  res.status(201).json(item);
});

router.put('/:id', async (req, res) => {
  const fields = parseItem(req.body);
  const item = await db.update('items', (items) => {
    const index = indexOf(items, req.params.id);
    items[index] = { id: items[index].id, ...fields };
    return items[index];
  });
  res.json(item);
});

router.delete('/:id', async (req, res) => {
  await db.update('items', (items) => {
    items.splice(indexOf(items, req.params.id), 1);
  });
  res.status(204).end();
});

module.exports = router;
