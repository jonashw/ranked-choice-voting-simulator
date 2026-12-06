// Made-up candidates get an Open Peeps drawing (CC0, by Pablo Stanley), drawn ahead of
// time by scripts/avatars.mjs. Real people get their initials instead: a cartoon of a
// real person would be a caricature.
export default function Avatar({ candidate, size = 40 }) {
  if (candidate.real) {
    const initials = candidate.name
      .split(/\s+/)
      .filter((w) => /^[A-Z]/.test(w))
      .slice(0, 2)
      .map((w) => w[0])
      .join('');
    return (
      <span className="avatar initials" style={{ width: size, height: size }} aria-hidden="true">
        {initials}
      </span>
    );
  }
  return <img className="avatar" src={`/avatars/${candidate.name.toLowerCase()}.svg`} width={size} height={size} alt="" />;
}
