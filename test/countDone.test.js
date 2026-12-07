const test = require('node:test');
const assert = require('node:assert');
const { tasks, markDone } = require('../src/tasks');
const { countDone } = require('../src/filters');

test('đếm việc đã xong trong danh sách T1-T3 trả về 1', () => {
  assert.strictEqual(countDone(tasks), 1);
});

test('đếm việc đã xong với danh sách rỗng trả về 0', () => {
  assert.strictEqual(countDone([]), 0);
});

test('đếm việc đã xong sau khi đánh dấu T2 hoàn thành trả về 2', () => {
  const after = markDone(tasks, 'T2');
  assert.strictEqual(countDone(after), 2);
  assert.strictEqual(countDone(tasks), 1);
});
