import { test } from 'node:test';
import assert from 'node:assert/strict';
import { History } from '../src/model.js';

test('saving no history does not retain every undo and redo step', () => {
  const history = new History(['.']);
  history.set(['1']);
  history.set(['2']);
  history.undo();
  assert.deepEqual(history.steps(0), { past: [], future: [] });
  assert.equal(history.steps(1).past.length, 1);
  assert.equal(history.steps(1).future.length, 1);
  assert.throws(() => history.steps(-1), RangeError);
});
