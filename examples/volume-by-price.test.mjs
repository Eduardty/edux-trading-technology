import { test } from 'node:test';
import assert from 'node:assert/strict';
import { aggregateVolumeByPrice, pointOfControl } from './volume-by-price.mjs';

test('aggregates distinct sides at a price without losing unknown volume', () => {
  const events = [
    { priceTicks: 100, size: 5, side: 'buy' },
    { priceTicks: 100, size: 2, side: 'sell' },
    { priceTicks: 100, size: 3, side: 'unknown' },
  ];
  assert.deepEqual(aggregateVolumeByPrice(events), [
    { priceTicks: 100, buy: 5, sell: 2, unknown: 3, total: 10 },
  ]);
});

test('POC selects the highest aggregate volume', () => {
  const events = [
    { priceTicks: 100, size: 3, side: 'buy' },
    { priceTicks: 101, size: 7, side: 'sell' },
  ];
  assert.equal(pointOfControl(events).priceTicks, 101);
});

test('POC ties resolve to the lower tick index regardless of event order', () => {
  const events = [
    { priceTicks: 101, size: 7, side: 'buy' },
    { priceTicks: 100, size: 7, side: 'sell' },
  ];
  assert.equal(pointOfControl(events).priceTicks, 100);
});

test('empty input returns no point of control', () => {
  assert.equal(pointOfControl([]), null);
});

test('rejects invalid event data', () => {
  assert.throws(() => aggregateVolumeByPrice([
    { priceTicks: 100.5, size: 2, side: 'buy' },
  ]), TypeError);
  assert.throws(() => aggregateVolumeByPrice([
    { priceTicks: 100, size: 0, side: 'buy' },
  ]), TypeError);
  assert.throws(() => aggregateVolumeByPrice([
    { priceTicks: 100, size: 2, side: 'ambiguous' },
  ]), TypeError);
});

test('rejects unsafe integer aggregation', () => {
  assert.throws(() => aggregateVolumeByPrice([
    { priceTicks: 100, size: Number.MAX_SAFE_INTEGER, side: 'buy' },
    { priceTicks: 100, size: 1, side: 'sell' },
  ]), RangeError);
});
