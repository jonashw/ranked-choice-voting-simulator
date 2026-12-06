export const fmt = (n) => n.toLocaleString('en-US');
export const pct = (n, of) => (of ? `${((n / of) * 100).toFixed(1)}%` : '0%');
// Oxford comma, always.
export const nameList = (items) =>
  items.length < 3 ? items.join(' and ') : `${items.slice(0, -1).join(', ')}, and ${items.at(-1)}`;
