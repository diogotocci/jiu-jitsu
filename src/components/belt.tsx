import { describeRank, MAX_DEGREE } from '@/domain/belts';

const COLORS: Record<string, string> = {
  white: '#f4f4f2',
  blue: '#1f4fa3',
  purple: '#5b2a86',
  brown: '#6b4226',
  black: '#141414',
  grey: '#8d8d92',
  yellow: '#e8b923',
  orange: '#e06a1b',
  green: '#2f7d3a',
};

/** Draws the belt with its bar (ponteira) and the degree stripes, as on a real belt. */
export function Belt({ belt, degree }: { belt: string; degree: number }) {
  const [base, middle] = belt.split('-');
  const color = COLORS[base] ?? COLORS.white;
  const stripe = middle === 'white' ? COLORS.white : COLORS.black;
  const bar = base === 'black' ? '#8a1820' : '#141414';

  return (
    <svg className="belt" viewBox="0 0 320 36" role="img" aria-label={describeRank(belt, degree)}>
      <rect x="0.5" y="0.5" width="319" height="35" rx="4" fill={color} stroke="rgb(0 0 0 / 0.25)" />
      {middle ? <rect x="0" y="13" width="320" height="10" fill={stripe} /> : null}
      <rect x="224" y="0" width="80" height="36" fill={bar} />
      {Array.from({ length: MAX_DEGREE }, (_, index) => (
        <rect key={index} x={234 + index * 17} y="0" width="9" height="36" fill="#fff" opacity={index < degree ? 1 : 0.12} />
      ))}
    </svg>
  );
}
