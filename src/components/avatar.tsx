type Props = { student: { id: string; name: string; photoUpdatedAt: Date | null }; size?: number };

const initials = (name: string) =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');

export function photoUrl(student: Props['student']): string | null {
  return student.photoUpdatedAt ? `/fotos/${student.id}?v=${student.photoUpdatedAt.getTime()}` : null;
}

/** The student's photo, or their initials when there is none. */
export function Avatar({ student, size = 40 }: Props) {
  const url = photoUrl(student);
  return url ? (
    <img className="avatar" src={url} alt="" width={size} height={size} loading="lazy" />
  ) : (
    <span className="avatar" style={{ width: size, height: size, fontSize: size * 0.38 }} aria-hidden>
      {initials(student.name)}
    </span>
  );
}
