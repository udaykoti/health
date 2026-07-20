/**
 * @fileoverview User profile model schema.
 * Stores health and fitness data linked to a user.
 * Includes body metrics, goals, dietary preferences, and daily targets.
 */

const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  age: { type: Number },
  gender: { type: String, enum: ['male', 'female', 'other'] },
  height: { type: Number },
  weight: { type: Number },
  targetWeight: { type: Number },
  goal: { type: String, enum: ['lose', 'gain', 'maintain'] },
  dietaryPreference: { type: String, enum: ['vegetarian', 'vegan', 'non-vegetarian', 'eggetarian'] },
  activityLevel: { type: String, enum: ['sedentary', 'light', 'moderate', 'active', 'very-active'] },
  dailyCalorieGoal: { type: Number, default: 2000 },
  dailyWaterGoal: { type: Number, default: 8 },
}, { timestamps: true });

module.exports = mongoose.model('Profile', profileSchema);
