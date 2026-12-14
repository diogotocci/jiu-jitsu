// Belt ranks from requirements 3.7: five adult belts, and the kids belts used before 16 years old.
export const BELTS = [
  { id: 'white', label: 'Branca', group: 'adult' },
  { id: 'blue', label: 'Azul', group: 'adult' },
  { id: 'purple', label: 'Roxa', group: 'adult' },
  { id: 'brown', label: 'Marrom', group: 'adult' },
  { id: 'black', label: 'Preta', group: 'adult' },
  { id: 'grey-white', label: 'Cinza e branca', group: 'kids' },
  { id: 'grey', label: 'Cinza', group: 'kids' },
  { id: 'grey-black', label: 'Cinza e preta', group: 'kids' },
  { id: 'yellow-white', label: 'Amarela e branca', group: 'kids' },
  { id: 'yellow', label: 'Amarela', group: 'kids' },
  { id: 'yellow-black', label: 'Amarela e preta', group: 'kids' },
  { id: 'orange-white', label: 'Laranja e branca', group: 'kids' },
  { id: 'orange', label: 'Laranja', group: 'kids' },
  { id: 'orange-black', label: 'Laranja e preta', group: 'kids' },
  { id: 'green-white', label: 'Verde e branca', group: 'kids' },
  { id: 'green', label: 'Verde', group: 'kids' },
  { id: 'green-black', label: 'Verde e preta', group: 'kids' },
] as const;

export type BeltId = (typeof BELTS)[number]['id'];

export const MAX_DEGREE = 4;

export function isBelt(value: unknown): value is BeltId {
  return BELTS.some((belt) => belt.id === value);
}

export function beltLabel(belt: string): string {
  return BELTS.find((candidate) => candidate.id === belt)?.label ?? belt;
}

export function describeRank(belt: string, degree: number): string {
  const name = `Faixa ${beltLabel(belt).toLowerCase()}`;
  return degree > 0 ? `${name}, ${degree}º grau` : name;
}

// Rank order: white, then the kids belts, then the adult colored belts. A kid moves from any kids belt to blue.
const RANK_ORDER: string[] = [
  'white',
  ...BELTS.filter((belt) => belt.group === 'kids').map((belt) => belt.id),
  ...BELTS.filter((belt) => belt.group === 'adult' && belt.id !== 'white').map((belt) => belt.id),
];

type Rank = { belt: string; degree: number };

const rankValue = (rank: Rank) => RANK_ORDER.indexOf(rank.belt) * (MAX_DEGREE + 1) + rank.degree;

/** There is no demotion of degree or belt (requirements 9.12). */
export function isPromotion(from: Rank, to: Rank): boolean {
  return rankValue(to) > rankValue(from);
}
