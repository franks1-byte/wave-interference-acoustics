import assert from 'node:assert/strict';
import test from 'node:test';
import { createModel, stepModel } from '../src/engine.js';
test('wave-interference-acoustics advances simulation state safely within bounds', () => {
  const m = createModel();
  for (let i = 0; i < 15; i++) stepModel(m, 16, 12);
  assert.equal(m.epoch, 15);
  assert.ok(m.x >= 2 && m.x <= 180);
  assert.ok(m.y >= 2 && m.y <= 180);
});
