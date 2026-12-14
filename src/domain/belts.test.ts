import { describe, expect, it } from 'vitest';
import { BELTS, beltLabel, describeRank, isBelt, isPromotion } from './belts';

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

describe('isPromotion', () => {
  it('accepts a higher degree or belt, including kids to adult belts', () => {
    expect(isPromotion({ belt: 'white', degree: 0 }, { belt: 'white', degree: 1 })).toBe(true);
    expect(isPromotion({ belt: 'white', degree: 4 }, { belt: 'blue', degree: 0 })).toBe(true);
    expect(isPromotion({ belt: 'green-black', degree: 4 }, { belt: 'blue', degree: 0 })).toBe(true);
  });

  it('rejects the same rank or a lower one', () => {
    expect(isPromotion({ belt: 'blue', degree: 2 }, { belt: 'blue', degree: 2 })).toBe(false);
    expect(isPromotion({ belt: 'blue', degree: 0 }, { belt: 'white', degree: 4 })).toBe(false);
    expect(isPromotion({ belt: 'grey', degree: 0 }, { belt: 'grey-white', degree: 4 })).toBe(false);
  });
});
