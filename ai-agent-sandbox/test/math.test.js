import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sum } from '../src/math.js';

test('sum returns the sum of two numbers', () => {
  assert.equal(sum(2, 3), 5);
});
