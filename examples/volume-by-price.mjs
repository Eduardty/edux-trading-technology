// Stand-alone public portfolio illustration; not the source of a private indicator.
// Synthetic or pre-classified market events only. No broker connection.
export function aggregateVolumeByPrice(events) {
  const levels = new Map();
  for (const { priceTicks, size, side } of events) {
    if (!Number.isSafeInteger(priceTicks)) {
      throw new TypeError('priceTicks must be an integer tick index');
    }
    if (!Number.isSafeInteger(size) || size <= 0) {
      throw new TypeError('size must be a positive integer');
    }
    if (!['buy', 'sell', 'unknown'].includes(side)) {
      throw new TypeError('side must be buy, sell or unknown');
    }
    const level = levels.get(priceTicks) ?? {
      priceTicks, buy: 0, sell: 0, unknown: 0, total: 0,
    };
    if (!Number.isSafeInteger(level.total + size)) {
      throw new RangeError('Volume exceeds safe integer precision');
    }
    level[side] += size;
    level.total += size;
    levels.set(priceTicks, level);
  }
  return [...levels.values()]
    .sort((a, b) => a.priceTicks - b.priceTicks);
}

// Deterministic POC: highest volume, then lowest tick index if tied.
export function pointOfControl(events) {
  const levels = aggregateVolumeByPrice(events);
  return levels.reduce((best, level) =>
    best === null || level.total > best.total ? level : best, null);
}
