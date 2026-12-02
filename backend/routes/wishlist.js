const express = require('express');
const router = express.Router();
const User = require('../models/User');
const jwt = require('jsonwebtoken');

// ── AUTH MIDDLEWARE ──
const auth = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ success: false, message: 'Not logged in' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ success: false, message: 'Invalid token' });
  }
};

// ── GET WISHLIST ──
router.get('/', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .populate('wishlist', 'name price salePrice images rating stock');
    res.json({ success: true, wishlist: user.wishlist });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── ADD TO WISHLIST ──
router.post('/:productId', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    const already = user.wishlist.includes(req.params.productId);
    if (already) {
      return res.status(400).json({ success: false, message: 'Already in wishlist' });
    }

    user.wishlist.push(req.params.productId);
    await user.save();

    res.json({ success: true, message: 'Added to wishlist!' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── REMOVE FROM WISHLIST ──
router.delete('/:productId', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    user.wishlist = user.wishlist.filter(
      id => id.toString() !== req.params.productId
    );
    await user.save();
    res.json({ success: true, message: 'Removed from wishlist!' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;