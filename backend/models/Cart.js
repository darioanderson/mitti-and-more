const mongoose = require('mongoose');

const cartItemSchema = new mongoose.Schema({
  product:  { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  name:     { type: String, required: true },
  image:    { type: String },
  price:    { type: Number, required: true },
  quantity: { type: Number, required: true, default: 1 },
  color:    { type: String },
});

const cartSchema = new mongoose.Schema({
  user:       { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  items:      [cartItemSchema],
  coupon:     { type: String },
  discount:   { type: Number, default: 0 },
  updatedAt:  { type: Date, default: Date.now },
}, { timestamps: true });

// Auto calculate total
cartSchema.virtual('total').get(function() {
  return this.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
});

module.exports = mongoose.model('Cart', cartSchema);