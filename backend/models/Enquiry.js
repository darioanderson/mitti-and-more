const mongoose = require('mongoose');

const enquirySchema = new mongoose.Schema({
  name:     { type: String, required: true },
  email:    { type: String, required: true },
  phone:    { type: String, required: true },
  type:     { type: String, enum: ['bulk', 'corporate', 'wedding', 'general'], default: 'general' },
  message:  { type: String, required: true },
  quantity: { type: Number },
  budget:   { type: String },
  status:   { type: String, enum: ['new', 'contacted', 'resolved'], default: 'new' },
  adminNote:{ type: String },
}, { timestamps: true });

module.exports = mongoose.model('Enquiry', enquirySchema);