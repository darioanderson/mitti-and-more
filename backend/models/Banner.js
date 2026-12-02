const mongoose = require('mongoose');

const bannerSchema = new mongoose.Schema({
  title:      { type: String, required: true },
  subtitle:   { type: String },
  image:      { type: String, required: true },
  mobileImage:{ type: String },
  link:       { type: String },
  buttonText: { type: String },
  position:   { type: String, enum: ['hero', 'middle', 'bottom'], default: 'hero' },
  isActive:   { type: Boolean, default: true },
  sortOrder:  { type: Number, default: 0 },
  startDate:  { type: Date },
  endDate:    { type: Date },
}, { timestamps: true });

module.exports = mongoose.model('Banner', bannerSchema);