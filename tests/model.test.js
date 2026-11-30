import {test} from 'node:test';
import assert from 'node:assert/strict';
import {analyze} from '../site/model.js';
test('normalizes weights across different maxima',()=>assert.match(analyze(['','A|3|4|5\nB|1|6|10']),/Weighted score: 75.00%/));
test('rejects a score above its allowed maximum',()=>assert.throws(()=>analyze(['','A|1|5|4']),/Line 1/));
