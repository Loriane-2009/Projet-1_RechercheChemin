/**
 * Generate a random integer between min and max (inclusive)
 * @param {number} min - Minimum value (inclusive)
 * @param {number} max - Maximum value (inclusive)
 * @returns {number} Random integer between min and max
 */
export function randomInt(min, max) {
  if (typeof min !== 'number' || typeof max !== 'number') throw new TypeError('Both min and max must be numbers');
  if (min > max) throw new RangeError('min must be less than or equal to max');
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
