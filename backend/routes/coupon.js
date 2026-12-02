const express = require('express');
const router = express.Router();
const Coupon = require('../models/Coupon');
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

// ── APPLY COUPON ──
router.post('/apply', auth, async (req, res) => {
  try {
    const { code, orderTotal } = req.body;

    // Find coupon
    const coupon = await Coupon.findOne({ code: code.toUpperCase(), isActive: true });
    if (!coupon) {
      return res.status(404).json({ success: false, message: 'Invalid coupon code' });
    }

    // Check expiry
    if (new Date() > coupon.expiresAt) {
      return res.status(400).json({ success: false, message: 'Coupon has expired' });
    }

    // Check usage limit
    if (coupon.usedCount >= coupon.usageLimit) {
      return res.status(400).json({ success: false, message: 'Coupon usage limit reached' });
    }

    // Check if user already used it
    if (coupon.usedBy.includes(req.user.id)) {
      return res.status(400).json({ success: false, message: 'You have already used this coupon' });
    }

    // Check minimum order
    if (orderTotal < coupon.minOrder) {
      return res.status(400).json({
        success: false,
        message: `Minimum order amount is ₹${coupon.minOrder}`
      });
    }

    // Calculate discount
    let discount = 0;
    if (coupon.type === 'percent') {
      discount = (orderTotal * coupon.value) / 100;
      if (coupon.maxDiscount) discount = Math.min(discount, coupon.maxDiscount);
    } else {
      discount = coupon.value;
    }

    res.json({
      success: true,
      message: 'Coupon applied!',
      discount,
      coupon: {
        code: coupon.code,
        type: coupon.type,
        value: coupon.value,
        description: coupon.description,
      }
    });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── MARK COUPON AS USED ──
router.post('/use', auth, async (req, res) => {
  try {
    const { code } = req.body;
    await Coupon.findOneAndUpdate(
      { code: code.toUpperCase() },
      { $inc: { usedCount: 1 }, $push: { usedBy: req.user.id } }
    );
    res.json({ success: true, message: 'Coupon marked as used' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;