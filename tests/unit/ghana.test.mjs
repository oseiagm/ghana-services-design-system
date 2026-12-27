import test from 'node:test';
import assert from 'node:assert/strict';
import { parsePhone, parseGhanaCard, parseDigitalAddress, parseCedis } from '../../packages/core/src/js/ghana.js';

test('phone numbers people really type become one format', () => {
  for (const s of ['0240000000', '024 000 0000', '(024) 000-0000', '+233 24 000 0000', '233240000000', '00233240000000', '+233 (0)24 000 0000', '024.000.0000'])
    assert.deepEqual(parsePhone(s), { ok: true, value: '+233240000000', display: '024 000 0000' }, s);
});
test('bad phone numbers get a helpful message', () => {
  for (const s of ['', '024 000', '02400000000', '024 OOO 0000', '+44 20 7946 0000', '240000000', null, '0000000000']) {
    const r = parsePhone(s); assert.equal(r.ok, false, String(s)); assert.ok(r.message.length > 10);
  }
});
test('Ghana Card numbers are tidied', () => {
  for (const s of ['GHA-000000000-0', 'gha 000000000 0', 'GHA0000000000', 'GHA–000000000–0'])
    assert.equal(parseGhanaCard(s).value, 'GHA-000000000-0', s);
});
test('Ghana Card length and prefix can change', () => {
  assert.equal(parseGhanaCard('GHA-0000000000-0', { digits: 10 }).ok, true);
  assert.equal(parseGhanaCard('NGA-000000000-0', { prefixes: ['GHA', 'NGA'] }).ok, true);
});
test('bad Ghana Card numbers are refused', () => {
  for (const s of ['', '000000000-0', 'GHA-123', 'GHA-00000000A-0', 'GHA-0000000000-0']) assert.equal(parseGhanaCard(s).ok, false, s);
});
test('digital addresses', () => {
  assert.equal(parseDigitalAddress('ga 543 0125').value, 'GA-543-0125');
  assert.equal(parseDigitalAddress('AK-0395-5028').value, 'AK-0395-5028');
  for (const s of ['', 'GA-54-0125', '543-0125', 'GAA-543-0125']) assert.equal(parseDigitalAddress(s).ok, false, s);
});
test('cedi amounts stay exact', () => {
  assert.deepEqual(parseCedis('GH₵ 1,250.50'), { ok: true, value: 125050, display: 'GH₵ 1,250.50' });
  assert.equal(parseCedis('150.5').value, 15050);
  for (const s of ['', 'free', '1.234', '-5']) assert.equal(parseCedis(s).ok, false, s);
});
