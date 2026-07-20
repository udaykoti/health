/**
 * @fileoverview Main Express application entry point.
 * Configures middleware, mounts route modules, and starts the server.
 * Can be used as a module (for testing) or run directly.
 *
 * Routes:
 *   /api/auth      - User authentication
 *   /api/profile   - User health profile
 *   /api/foods     - Food database
 *   /api/meals     - Meal logging
 *   /api/dashboard - Aggregated nutrition data
 *   /api/chat      - AI nutrition assistant
 *   /api/water     - Water intake tracking
 *   /api/health    - Server health check
 */

const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', require('./routes/auth'));
app.use('/api/profile', require('./routes/profile'));
app.use('/api/foods', require('./routes/foods'));
app.use('/api/meals', require('./routes/meals'));
app.use('/api/dashboard', require('./routes/dashboard'));
app.use('/api/chat', require('./routes/chat'));
app.use('/api/water', require('./routes/water'));

/**
 * GET /api/health
 * Simple health check endpoint.
 * @returns {Object} { status: 'ok', timestamp: ISO string }
 */
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

/**
 * Global error handler. Catches any unhandled errors in route chain.
 */
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: err.message || 'Internal server error' });
});

const PORT = process.env.PORT || 5000;

// Start server only when run directly (not when imported for testing)
if (require.main === module) {
  connectDB().then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  });
}

module.exports = app;
