/**
 * @fileoverview Meal log routes for tracking daily food intake.
 *
 * @route GET    /api/meals     - Get meals (optionally filtered by date)
 * @route POST   /api/meals     - Log a new meal
 * @route DELETE /api/meals/:id - Delete a meal log entry
 */

const express = require('express');
const MealLog = require('../models/MealLog');
const { auth } = require('../middleware/auth');

const router = express.Router();

/**
 * GET /api/meals
 * Get the authenticated user's meal logs.
 * @query {string} date - Filter by specific date (YYYY-MM-DD format)
 * @returns {Array} MealLog documents sorted by date descending, with populated food reference.
 */
router.get('/', auth, async (req, res) => {
  try {
    const { date } = req.query;
    const query = { user: req.user._id };
    if (date) {
      const start = new Date(date);
      start.setHours(0, 0, 0, 0);
      const end = new Date(date);
      end.setHours(23, 59, 59, 999);
      query.date = { $gte: start, $lte: end };
    }
    const meals = await MealLog.find(query).populate('food').sort({ date: -1 });
    res.json(meals);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/**
 * POST /api/meals
 * Log a new meal for the authenticated user.
 * @body {string} foodId     - Reference to Food document (optional)
 * @body {string} foodName   - Custom food name (optional if foodId provided)
 * @body {string} mealType   - breakfast|lunch|dinner|snack
 * @body {string} date       - ISO date string (defaults to now)
 * @body {number} quantity   - Number of servings (default: 1)
 * @body {string} servingSize - Serving description
 * @body {number} calories, protein, carbs, fat - Macros
 * @returns {Object} Created MealLog document (201).
 */
router.post('/', auth, async (req, res) => {
  try {
    const { foodId, foodName, mealType, date, quantity, servingSize, calories, protein, carbs, fat } = req.body;
    const meal = await MealLog.create({
      user: req.user._id,
      food: foodId,
      foodName,
      mealType,
      date: date || new Date(),
      quantity,
      servingSize,
      calories,
      protein,
      carbs,
      fat,
    });
    res.status(201).json(meal);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/**
 * DELETE /api/meals/:id
 * Delete a meal log entry owned by the authenticated user.
 * @param {string} id - MealLog document ID.
 * @returns {Object} { message: 'Meal removed' } or 404.
 */
router.delete('/:id', auth, async (req, res) => {
  try {
    const meal = await MealLog.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!meal) return res.status(404).json({ message: 'Meal not found' });
    res.json({ message: 'Meal removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
