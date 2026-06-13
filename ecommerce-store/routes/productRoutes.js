const express = require('express');
const Product = require('../models/Product');
const { authenticate } = require('./authRoutes');

const router = express.Router();

// ── GET /api/products  (list + filter + search) ──────────────────────────────
router.get('/', async (req, res) => {
  try {
    const { category, q, sort = '-createdAt', page = 1, limit = 20 } = req.query;
    const filter = { active: true };
    if (category) filter.category = category;
    if (q) filter.$text = { $search: q };

    const skip = (Number(page) - 1) * Number(limit);
    const [products, total] = await Promise.all([
      Product.find(filter).sort(sort).skip(skip).limit(Number(limit)),
      Product.countDocuments(filter),
    ]);
    res.json({ products, total, page: Number(page), pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── GET /api/products/:id ────────────────────────────────────────────────────
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found.' });
    res.json({ product });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── POST /api/products  (admin only) ─────────────────────────────────────────
router.post('/', authenticate, adminOnly, async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json({ product });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ── PUT /api/products/:id  (admin only) ──────────────────────────────────────
router.put('/:id', authenticate, adminOnly, async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!product) return res.status(404).json({ error: 'Product not found.' });
    res.json({ product });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ── DELETE /api/products/:id  (admin only — soft delete) ────────────────────
router.delete('/:id', authenticate, adminOnly, async (req, res) => {
  try {
    await Product.findByIdAndUpdate(req.params.id, { active: false });
    res.json({ message: 'Product deactivated.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── Helper middleware ────────────────────────────────────────────────────────
async function adminOnly(req, res, next) {
  const User = require('../models/User');
  const user = await User.findById(req.userId);
  if (!user || user.role !== 'admin')
    return res.status(403).json({ error: 'Admin access required.' });
  next();
}

module.exports = router;
