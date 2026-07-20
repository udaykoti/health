/**
 * @fileoverview User profile routes.
 *
 * @route GET  /api/profile  - Get current user's profile
 * @route PUT  /api/profile  - Create or update profile (upsert)
 */

const express = require('express');
const Profile = require('../models/Profile');
const { auth } = require('../middleware/auth');

const router = express.Router();

/**
 * GET /api/profile
 * Returns the authenticated user's profile, or empty object if none exists.
 */
router.get('/', auth, async (req, res) => {
  try {
    const profile = await Profile.findOne({ user: req.user._id });
    res.json(profile || {});
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/**
 * PUT /api/profile
 * Creates or updates the user's profile (upsert).
 * @body {number} age
 * @body {string} gender - male|female|other
 * @body {number} height - in cm
 * @body {number} weight - in kg
 * @body {number} targetWeight - in kg
 * @body {string} goal - lose|gain|maintain
 * @body {string} dietaryPreference - vegetarian|vegan|non-vegetarian|eggetarian
 * @body {string} activityLevel - sedentary|light|moderate|active|very-active
 * @body {number} dailyCalorieGoal
 * @body {number} dailyWaterGoal
 */
router.put('/', auth, async (req, res) => {
  try {
    const { age, gender, height, weight, targetWeight, goal, dietaryPreference, activityLevel, dailyCalorieGoal, dailyWaterGoal } = req.body;
    const profile = await Profile.findOneAndUpdate(
      { user: req.user._id },
      { age, gender, height, weight, targetWeight, goal, dietaryPreference, activityLevel, dailyCalorieGoal, dailyWaterGoal },
      { new: true, upsert: true }
    );
    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
