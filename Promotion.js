const mongoose = require('mongoose');

const PromotionSchema = new mongoose.Schema({
  product: { type: String, required: true },
  category: String,
  discount: { type: Number, required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' },
  status: { type: String, enum: ['active','inactive'], default: 'inactive' },
  publishedAt: Date,
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Promotion', PromotionSchema);
