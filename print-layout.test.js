const assert = require('node:assert/strict');
const layout = require('./print-layout');

assert.equal(layout.normalizePaperWidth(360), 360);
assert.equal(layout.normalizePaperWidth(384), 384);
assert.equal(layout.normalizePaperWidth(416), 416);
assert.equal(layout.normalizePaperWidth(512), 512);
assert.equal(layout.normalizePaperWidth(576), 576);
assert.equal(layout.normalizePaperWidth(500), 384);
assert.equal(layout.normalizeWidthPercent(75), 75);
assert.equal(layout.normalizeWidthPercent(33), 100);
assert.equal(layout.targetWidth(384, 100), 384);
assert.equal(layout.targetWidth(512, 50), 256);
assert.equal(layout.targetWidth(576, 50), 288);
assert.equal(layout.targetWidth(384, 25), 96);
console.log('print-layout tests passed');
