import { BELTS, MAX_DEGREE } from '@/domain/belts';

/** Belt and degree pickers shared by the student form and the promotion form. */
export function RankFields({ belt, degree }: { belt: string; degree: number }) {
  return (
    <div className="field-row">
      <label className="field">
        Faixa
        <select name="belt" defaultValue={belt}>
          <optgroup label="Adulto">
            {BELTS.filter((option) => option.group === 'adult').map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </optgroup>
          <optgroup label="Kids">
            {BELTS.filter((option) => option.group === 'kids').map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </optgroup>
        </select>
      </label>
      <label className="field">
        Grau
        <select name="degree" defaultValue={degree}>
          {Array.from({ length: MAX_DEGREE + 1 }, (_, value) => (
            <option key={value} value={value}>
              {value === 0 ? 'Sem grau' : `${value}º grau`}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
