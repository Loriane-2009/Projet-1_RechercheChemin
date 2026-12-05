/**
 * Entier aléatoire entre min et max (inclus)
 * @param {number} min - Valeur minimale (incluse)
 * @param {number} max - Valeur maximale (incluse)
 * @returns {number} Entier aléatoire entre min et max
 */
export function randomInt(min, max) {
  if (typeof min !== 'number' || typeof max !== 'number') throw new TypeError('min et max doivent être des nombres');
  if (min > max) throw new RangeError('min doit être inférieur ou égal à max');
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
