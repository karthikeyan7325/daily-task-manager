import assert from 'node:assert/strict';
import { test } from 'node:test';
import connectDB from '../config/db.js';

test('database connection explains when the URI is missing', async () => {
  await assert.rejects(connectDB(''), {
    message: 'MONGODB_URI is missing. Add it to your server/.env file.',
  });
});
