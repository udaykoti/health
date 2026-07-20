/**
 * @fileoverview Water intake log model schema.
 * Tracks daily water consumption per user.
 * Creates one document per day; increments on each add request.
 * Stores both glass count and milliliters (1 glass = 250ml).
 */

const mongoose = require('mongoose');

const waterLogSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, default: Date.now },
  glasses: { type: Number, default: 0 },
  ml: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('WaterLog', waterLogSchema);
