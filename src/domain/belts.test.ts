import { describe, expect, it } from 'vitest';
import { BELTS, beltLabel, describeRank, isBelt } from './belts';

describe('belts', () => {
  it('includes the five adult belts and the twelve kids belts (white is shared)', () => {
    expect(BELTS.filter((belt) => belt.group === 'adult')).toHaveLength(5);
    expect(BELTS.filter((belt) => belt.group === 'kids')).toHaveLength(12);
  });

  it('validates belt ids from untrusted input', () => {
    expect(isBelt('blue')).toBe(true);
    expect(isBelt('pink')).toBe(false);
  });

  it('describes the rank in Portuguese', () => {
    expect(beltLabel('grey-white')).toBe('Cinza e branca');
    expect(describeRank('blue', 0)).toBe('Faixa azul');
    expect(describeRank('blue', 2)).toBe('Faixa azul, 2º grau');
  });
});
