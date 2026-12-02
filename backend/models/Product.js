const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name:        { type: String, required: true },
  description: { type: String, required: true },
  price:       { type: Number, required: true },
  salePrice:   { type: Number },
  category:    { type: String, required: true },
  material:    { type: String },
  colors:      [String],
  images:      [String],
  stock:       { type: Number, default: 0 },
  sold:        { type: Number, default: 0 },
  rating:      { type: Number, default: 0 },
  numReviews:  { type: Number, default: 0 },
  isFeatured:  { type: Boolean, default: false },
  isActive:    { type: Boolean, default: true },
  tags:        [String],
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);