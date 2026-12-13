const assert = require('node:assert/strict');
const {summary} = require('@qa-fixture/core');
assert.equal(summary(2), 'Synthetic trail reports: 2');
