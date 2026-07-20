/**
 * @fileoverview Food database model schema.
 * Stores nutritional information for foods.
 * Used by the seed script to populate the database.
 * Includes full-text search index on name field.
 */

const mongoose = require('mongoose');

const foodSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  category: { type: String, required: true },
  calories: { type: Number, required: true },
  protein: { type: Number, default: 0 },
  carbs: { type: Number, default: 0 },
  fat: { type: Number, default: 0 },
  fiber: { type: Number, default: 0 },
  sugar: { type: Number, default: 0 },
  servingSize: { type: String },
  servingWeight: { type: Number },
}, { timestamps: true });

foodSchema.index({ name: 'text' });

module.exports = mongoose.model('Food', foodSchema);
