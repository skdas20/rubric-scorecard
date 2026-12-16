import {test} from 'node:test';
import assert from 'node:assert/strict';
import {analyze} from '../site/model.js';
test('normalizes weights across different maxima',()=>assert.match(analyze(['','A|3|4|5\nB|1|6|10']),/Weighted score: 75.00%/));
test('rejects a score above its allowed maximum',()=>assert.throws(()=>analyze(['','A|1|5|4']),/Line 1/));

const malformed = [
  ['exponential notation', '1e0'],
  ['type-like text', 'true'],
  ['whitespace only', ' \t '],
];
for (const [index, field] of ['weight', 'score', 'maximum'].entries()) {
  for (const [reason, value] of malformed) {
    test(`rejects ${reason} in the ${field} field`, () => {
      const values = ['1', '1', '5'];
      values[index] = value;
      assert.throws(() => analyze(['', `A|1|1|2\nB|${values.join('|')}`]), {message: /^Line 2:/});
    });
  }
}

test('accepts a padded zero score with decimal weight and maximum', () => {
  assert.match(analyze(['', 'A| .5 | 0 | 2.5 ']), /Weighted score: 0\.00%/);
});
