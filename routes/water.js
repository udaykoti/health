/**
 * @fileoverview Water intake tracking routes.
 * Manages daily water consumption logs with add and reset functionality.
 * One WaterLog document is created per user per day.
 *
 * @route GET  /api/water       - Get today's water log
 * @route POST /api/water/add   - Add water intake (default: 1 glass = 250ml)
 * @route POST /api/water/reset - Reset today's water count to zero
 */

const express = require('express');
const WaterLog = require('../models/WaterLog');
const { auth } = require('../middleware/auth');

const router = express.Router();

/**
 * GET /api/water
 * Returns or creates today's water log for the authenticated user.
 * @returns {Object} WaterLog document with glasses and ml.
 */
router.get('/', auth, async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    let log = await WaterLog.findOne({ user: req.user._id, date: { $gte: today, $lt: tomorrow } });
    if (!log) {
      log = await WaterLog.create({ user: req.user._id, glasses: 0, ml: 0 });
    }
    res.json(log);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/**
 * POST /api/water/add
 * Increments today's water intake.
 * @body {number} glasses - Number of glasses to add (default: 1).
 * @returns {Object} Updated WaterLog document.
 */
router.post('/add', auth, async (req, res) => {
  try {
    const { glasses = 1 } = req.body;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    let log = await WaterLog.findOne({ user: req.user._id, date: { $gte: today, $lt: tomorrow } });
    if (!log) {
      log = await WaterLog.create({ user: req.user._id, glasses, ml: glasses * 250 });
    } else {
      log.glasses += glasses;
      log.ml += glasses * 250;
      await log.save();
    }
    res.json(log);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/**
 * POST /api/water/reset
 * Resets today's water intake to zero.
 * @returns {Object} Reset WaterLog document or empty default.
 */
router.post('/reset', auth, async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    let log = await WaterLog.findOne({ user: req.user._id, date: { $gte: today, $lt: tomorrow } });
    if (log) {
      log.glasses = 0;
      log.ml = 0;
      await log.save();
    }
    res.json(log || { glasses: 0, ml: 0 });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
