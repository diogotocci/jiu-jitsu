/** Where the class happens and who teaches it, shared by the weekly schedule and one-off classes. */
export function ClassPlaceFields({ team, locations }: { team: { id: string; name: string }[]; locations: string[] }) {
  return (
    <div className="field-row">
      <label className="field">
        Local
        <input name="location" list="class-locations" placeholder="Energizer, Santa Teresa..." />
        <datalist id="class-locations">
          {locations.map((location) => (
            <option key={location} value={location} />
          ))}
        </datalist>
      </label>
      <label className="field">
        Professor
        <select name="instructorId" defaultValue="">
          <option value="">Sem definir</option>
          {team.map((member) => (
            <option key={member.id} value={member.id}>
              {member.name}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
