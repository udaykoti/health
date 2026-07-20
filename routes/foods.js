/**
 * @fileoverview Food routes for searching and managing food entries.
 *
 * @route GET  /api/foods     - Search foods with optional filters (paginated)
 * @route POST /api/foods     - Add a new food entry
 * @route GET  /api/foods/:id - Get a single food by ID
 */

const express = require('express');
const Food = require('../models/Food');
const { auth } = require('../middleware/auth');

const router = express.Router();

/**
 * GET /api/foods
 * Search foods with optional query params.
 * @query {string} search   - Regex search on food name
 * @query {string} category - Filter by category
 * @query {number} page     - Page number (default: 1)
 * @query {number} limit    - Results per page (default: 20)
 * @returns {Object} { foods, total, page, pages }
 */
router.get('/', auth, async (req, res) => {
  try {
    const { search, category, page = 1, limit = 20 } = req.query;
    const query = {};
    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }
    if (category) {
      query.category = category;
    }
    const foods = await Food.find(query)
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit));
    const total = await Food.countDocuments(query);
    res.json({ foods, total, page: parseInt(page), pages: Math.ceil(total / parseInt(limit)) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/**
 * POST /api/foods
 * Create a new food entry.
 * @body {Object} Food fields (name, category, calories, protein, carbs, fat, etc.)
 * @returns {Object} Created food document (201).
 */
router.post('/', auth, async (req, res) => {
  try {
    const food = await Food.create(req.body);
    res.status(201).json(food);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/**
 * GET /api/foods/:id
 * Get a single food by its MongoDB ID.
 * @param {string} id - Food document ID.
 * @returns {Object} Food document or 404.
 */
router.get('/:id', auth, async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);
    if (!food) return res.status(404).json({ message: 'Food not found' });
    res.json(food);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
