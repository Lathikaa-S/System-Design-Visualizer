import assert from 'node:assert/strict';
import test from 'node:test';
import { createRateLimiter } from '../src/middleware/rateLimit.js';

test('rate limiter blocks requests beyond its fixed window allowance', () => {
  let time = 100;
  const limit = createRateLimiter({ windowMs: 1_000, maximum: 2, now: () => time });
  const request = { ip: '127.0.0.1' };
  const outcomes = [];
  const next = (error) => outcomes.push(error?.statusCode || 200);
  limit(request, {}, next); limit(request, {}, next); limit(request, {}, next);
  time = 1_101; limit(request, {}, next);
  assert.deepEqual(outcomes, [200, 200, 429, 200]);
});
