const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const Order = require('../models/Order');
const User = require('../models/User');
const Enquiry = require('../models/Enquiry');
const jwt = require('jsonwebtoken');

// ── ADMIN AUTH MIDDLEWARE ──
const adminAuth = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ success: false, message: 'Not logged in' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Admin access only' });
    }
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ success: false, message: 'Invalid token' });
  }
};

// ── DASHBOARD STATS ──
router.get('/dashboard', adminAuth, async (req, res) => {
  try {
    const totalProducts = await Product.countDocuments();
    const totalOrders   = await Order.countDocuments();
    const totalUsers    = await User.countDocuments({ role: 'customer' });
    const totalEnquiries= await Enquiry.countDocuments({ status: 'new' });

    // Today's orders
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayOrders = await Order.countDocuments({ createdAt: { $gte: today } });

    // Total revenue
    const revenueData = await Order.aggregate([
      { $match: { paymentStatus: 'paid' } },
      { $group: { _id: null, total: { $sum: '$total' } } }
    ]);
    const totalRevenue = revenueData[0]?.total || 0;

    // Recent orders
    const recentOrders = await Order.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('user', 'name email');

    // Low stock products
    const lowStock = await Product.find({ stock: { $lte: 5 }, isActive: true })
      .select('name stock');

    res.json({
      success: true,
      stats: { totalProducts, totalOrders, totalUsers, totalRevenue, todayOrders, totalEnquiries },
      recentOrders,
      lowStock,
    });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── GET ALL ORDERS ──
router.get('/orders', adminAuth, async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    let filter = {};
    if (status) filter.orderStatus = status;

    const orders = await Order.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .populate('user', 'name email phone');

    const total = await Order.countDocuments(filter);

    res.json({ success: true, orders, total });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── UPDATE ORDER STATUS ──
router.put('/orders/:id', adminAuth, async (req, res) => {
  try {
    const { orderStatus, trackingNumber, deliveryPartner } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { orderStatus, trackingNumber, deliveryPartner },
      { new: true }
    );
    res.json({ success: true, message: 'Order updated!', order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── GET ALL USERS ──
router.get('/users', adminAuth, async (req, res) => {
  try {
    const users = await User.find({ role: 'customer' })
      .select('-password')
      .sort({ createdAt: -1 });
    res.json({ success: true, users });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── GET ALL ENQUIRIES ──
router.get('/enquiries', adminAuth, async (req, res) => {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 });
    res.json({ success: true, enquiries });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── UPDATE ENQUIRY STATUS ──
router.put('/enquiries/:id', adminAuth, async (req, res) => {
  try {
    const enquiry = await Enquiry.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status, adminNote: req.body.adminNote },
      { new: true }
    );
    res.json({ success: true, message: 'Enquiry updated!', enquiry });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;