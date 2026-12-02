const express = require('express');
const router = express.Router();
const Review = require('../models/Review');
const Product = require('../models/Product');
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

// ── GET PRODUCT REVIEWS ──
router.get('/:productId', async (req, res) => {
  try {
    const reviews = await Review.find({
      product: req.params.productId,
      isApproved: true
    })
    .populate('user', 'name')
    .sort({ createdAt: -1 });

    res.json({ success: true, reviews });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── ADD REVIEW ──
router.post('/', auth, async (req, res) => {
  try {
    const { product, rating, title, comment, images } = req.body;

    // Check if already reviewed
    const existing = await Review.findOne({ product, user: req.user.id });
    if (existing) {
      return res.status(400).json({ success: false, message: 'You already reviewed this product' });
    }

    const review = await Review.create({
      product,
      user: req.user.id,
      name: req.user.name,
      rating,
      title,
      comment,
      images,
    });

    // Update product rating
    const reviews = await Review.find({ product, isApproved: true });
    const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
    await Product.findByIdAndUpdate(product, {
      rating: avgRating.toFixed(1),
      numReviews: reviews.length
    });

    res.status(201).json({ success: true, message: 'Review submitted for approval!', review });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── MARK REVIEW HELPFUL ──
router.put('/:id/helpful', async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(
      req.params.id,
      { $inc: { helpful: 1 } },
      { new: true }
    );
    res.json({ success: true, review });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;