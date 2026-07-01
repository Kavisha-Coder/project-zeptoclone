const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  orderNumber: { type: String },
  items: [{
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    name: String,
    price: Number,
    image: String,
    quantity: Number,
  }],
  deliveryAddress: {
    name: String,
    phone: String,
    street: String,
    city: String,
    state: String,
    pincode: String,
  },
  paymentMethod: { type: String, required: true },
  status: { type: String, default: 'Placed', enum: ['Placed', 'Confirmed', 'Packed', 'Ready for Delivery', 'Out for Delivery', 'Delivered', 'Cancelled'] },
  subtotal: { type: Number, required: true },
  deliveryFee: { type: Number, default: 0 },
  handlingCharge: { type: Number, default: 4 },
  total: { type: Number, required: true },
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
