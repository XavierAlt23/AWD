const mongoose = require('mongoose');

const productSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true }
  },
  { collection: 'Products' }
);

module.exports = mongoose.model('Product', productSchema);
