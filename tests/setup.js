/**
 * @fileoverview Jest test setup file.
 * Configures an in-memory MongoDB instance for isolated testing.
 * Runs before all tests and cleans up after each test.
 *
 * Referenced by jest.config.js in setupFilesAfterEnv.
 */

const { MongoMemoryServer } = require('mongodb-memory-server');
const mongoose = require('mongoose');

let mongoServer;

// Set JWT_SECRET for tests
process.env.JWT_SECRET = 'test-jwt-secret-key-for-testing';

/**
 * Before all tests: start in-memory MongoDB and connect Mongoose.
 */
beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);
});

/**
 * After all tests: disconnect Mongoose and stop in-memory MongoDB.
 */
afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

/**
 * After each test: clear all collections for test isolation.
 */
afterEach(async () => {
  const collections = mongoose.connection.collections;
  for (const key in collections) {
    await collections[key].deleteMany({});
  }
});
