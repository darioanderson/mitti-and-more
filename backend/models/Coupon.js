const mongoose = require('mongoose');

const couponSchema = new mongoose.Schema({
  code:         { type: String, required: true, unique: true, uppercase: true },
  description:  { type: String },
  type:         { type: String, enum: ['percent', 'flat'], required: true },
  value:        { type: Number, required: true },
  minOrder:     { type: Number, default: 0 },
  maxDiscount:  { type: Number },
  usageLimit:   { type: Number, default: 1 },
  usedCount:    { type: Number, default: 0 },
  usedBy:       [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  isActive:     { type: Boolean, default: true },
  expiresAt:    { type: Date, required: true },
  forFirstOrder:{ type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Coupon', couponSchema);