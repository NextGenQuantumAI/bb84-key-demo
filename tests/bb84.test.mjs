import test from 'node:test';
import assert from 'node:assert/strict';
import { measurePhoton, simulateBB84 } from '../src/bb84.js';

test('same-basis photon measurement is deterministic', () => {
  for (const basis of ['+', 'x']) {
    for (const bit of [0, 1]) {
      assert.equal(measurePhoton(bit, basis, basis), bit);
    }
  }
});

test('BB84 without Eve yields zero QBER', () => {
  const sim = simulateBB84({ length: 200, eveActive: false });
  assert.equal(sim.errors, 0);
  assert.equal(sim.qber, 0);
  assert.equal(sim.siftedAlice, sim.siftedBob);
});

test('BB84 with full Eve interception introduces ~25% QBER', () => {
  const sim = simulateBB84({ length: 4000, eveActive: true, eveRate: 1.0 });
  assert.ok(sim.siftedLength > 1500);
  assert.ok(sim.qber > 0.19 && sim.qber < 0.31, `Unexpected QBER: ${sim.qber}`);
});
