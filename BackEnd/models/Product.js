const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  oldPrice: { type: Number, default: 0 },
  discount: { type: Number, default: 0 },
  images: [String],
  quantityUnit: { type: String, default: '' },
  feature: { type: String, default: '' },
  rating: { type: String, default: '' },
  section: { type: String, required: true },
  brand: { type: String, default: '' },
  isBestseller: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
