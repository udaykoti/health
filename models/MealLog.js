/**
 * @fileoverview Meal log model schema.
 * Tracks individual meal entries for users.
 * Supports linking to a Food document or standalone food name entry.
 * Stores macros (calories, protein, carbs, fat) per meal.
 */

const mongoose = require('mongoose');

const mealLogSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  food: { type: mongoose.Schema.Types.ObjectId, ref: 'Food' },
  foodName: { type: String },
  mealType: { type: String, enum: ['breakfast', 'lunch', 'dinner', 'snack'], required: true },
  date: { type: Date, default: Date.now },
  quantity: { type: Number, default: 1 },
  servingSize: { type: String },
  calories: { type: Number, default: 0 },
  protein: { type: Number, default: 0 },
  carbs: { type: Number, default: 0 },
  fat: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('MealLog', mealLogSchema);
