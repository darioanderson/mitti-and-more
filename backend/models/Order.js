const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  product:  { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  name:     { type: String, required: true },
  image:    { type: String },
  price:    { type: Number, required: true },
  quantity: { type: Number, required: true },
  color:    { type: String },
});

const orderSchema = new mongoose.Schema({
  user:         { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items:        [orderItemSchema],
  address: {
    name:       { type: String, required: true },
    phone:      { type: String, required: true },
    street:     { type: String, required: true },
    city:       { type: String, required: true },
    state:      { type: String, required: true },
    pincode:    { type: String, required: true },
  },
  paymentMethod:  { type: String, enum: ['razorpay', 'cod'], required: true },
  paymentStatus:  { type: String, enum: ['pending', 'paid', 'failed'], default: 'pending' },
  razorpayOrderId:  { type: String },
  razorpayPaymentId:{ type: String },
  orderStatus: {
    type: String,
    enum: ['placed', 'confirmed', 'packed', 'shipped', 'delivered', 'cancelled'],
    default: 'placed'
  },
  trackingNumber: { type: String },
  deliveryPartner:{ type: String },
  subtotal:     { type: Number, required: true },
  shippingCost: { type: Number, default: 0 },
  discount:     { type: Number, default: 0 },
  total:        { type: Number, required: true },
  couponCode:   { type: String },
  notes:        { type: String },
  deliveredAt:  { type: Date },
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);