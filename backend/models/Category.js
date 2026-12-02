const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
  name:         { type: String, required: true, unique: true },
  slug:         { type: String, required: true, unique: true, lowercase: true },
  description:  { type: String },
  image:        { type: String },
  banner:       { type: String },
  parent:       { type: mongoose.Schema.Types.ObjectId, ref: 'Category', default: null },
  isActive:     { type: Boolean, default: true },
  isFeatured:   { type: Boolean, default: false },
  sortOrder:    { type: Number, default: 0 },
  metaTitle:    { type: String },
  metaDesc:     { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Category', categorySchema);