const mongoose = require('mongoose');

const CodeSchema = new mongoose.Schema({
  code: String,
  createdAt: { type: Date, default: Date.now },
  expiresAt: Date,
});

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  emailOrPhone: { type: String, required: true, unique: true },
  password: String,
  createdAt: { type: Date, default: Date.now },
  verificationCodes: [CodeSchema],
});

module.exports = mongoose.model('User', UserSchema);
