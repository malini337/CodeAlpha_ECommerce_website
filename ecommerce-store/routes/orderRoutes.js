const express = require('express');
const Order = require('../models/Order');
const Product = require('../models/Product');
const { authenticate } = require('./authRoutes');

const router = express.Router();

// ── POST /api/orders  (create order) ─────────────────────────────────────────
router.post('/', async (req, res) => {
  try {
    const { items, shipping, guestEmail } = req.body;
    if (!items?.length) return res.status(400).json({ error: 'Cart is empty.' });

    // Fetch products and validate stock
    const orderItems = [];
    let subtotal = 0;

    for (const cartItem of items) {
      const product = await Product.findById(cartItem.productId);
      if (!product) return res.status(404).json({ error: `Product ${cartItem.productId} not found.` });
      if (product.stock < cartItem.qty)
        return res.status(400).json({ error: `Insufficient stock for ${product.name}.` });

      orderItems.push({ product: product._id, name: product.name, price: product.price, qty: cartItem.qty });
      subtotal += product.price * cartItem.qty;

      // Decrement stock
      product.stock -= cartItem.qty;
      await product.save();
    }

    const shippingCost = subtotal > 100 ? 0 : 9.99;
    const tax = subtotal * 0.08;
    const total = subtotal + shippingCost + tax;

    // Attach user if authenticated
    let userId;
    const authHeader = req.headers.authorization;
    if (authHeader?.startsWith('Bearer ')) {
      try {
        const jwt = require('jsonwebtoken');
        const decoded = jwt.verify(authHeader.split(' ')[1], process.env.JWT_SECRET || 'nova_secret_change_me');
        userId = decoded.id;
      } catch { /* guest order */ }
    }

    const order = await Order.create({
      user: userId,
      guestEmail,
      items: orderItems,
      shipping,
      subtotal,
      shippingCost,
      tax,
      total,
      status: 'confirmed',
      paymentStatus: 'paid',
    });

    res.status(201).json({ order });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── GET /api/orders  (user's orders) ─────────────────────────────────────────
router.get('/', authenticate, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.userId })
      .sort('-createdAt')
      .populate('items.product', 'name emoji');
    res.json({ orders });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── GET /api/orders/:id ──────────────────────────────────────────────────────
router.get('/:id', authenticate, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('items.product');
    if (!order) return res.status(404).json({ error: 'Order not found.' });
    // Allow owner or admin
    if (order.user?.toString() !== req.userId) {
      const User = require('../models/User');
      const user = await User.findById(req.userId);
      if (user?.role !== 'admin') return res.status(403).json({ error: 'Forbidden.' });
    }
    res.json({ order });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── PATCH /api/orders/:id/status  (admin) ────────────────────────────────────
router.patch('/:id/status', authenticate, async (req, res) => {
  try {
    const User = require('../models/User');
    const admin = await User.findById(req.userId);
    if (admin?.role !== 'admin') return res.status(403).json({ error: 'Admin only.' });

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!order) return res.status(404).json({ error: 'Order not found.' });
    res.json({ order });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
