import { useState } from 'react';

// Same contract as jonashw.dev: data-theme on <html>, saved under jw-theme, absent = follow the device.
const read = () => {
  try {
    return localStorage.getItem('jw-theme') || 'system';
  } catch {
    return 'system';
  }
};

export default function ThemeSwitch() {
  const [theme, setTheme] = useState(read);
  const choose = (t) => {
    setTheme(t);
    const html = document.documentElement;
    try {
      if (t === 'system') localStorage.removeItem('jw-theme');
      else localStorage.setItem('jw-theme', t);
    } catch {}
    if (t === 'system') html.removeAttribute('data-theme');
    else html.setAttribute('data-theme', t);
    const dark = t === 'dark' || (t === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
    document.querySelector('meta[name=theme-color]').content = dark ? '#1f2327' : '#ebeef1';
  };
  return (
    <div className="jw-theme">
      <span id="theme-label">Theme</span>
      <div className="jw-seg" role="radiogroup" aria-labelledby="theme-label">
        {[
          ['system', 'System'],
          ['light', 'Light'],
          ['dark', 'Dark'],
        ].map(([value, label]) => (
          <label key={value}>
            <input type="radio" name="jw-theme" value={value} checked={theme === value} onChange={() => choose(value)} />
            {label}
          </label>
        ))}
      </div>
    </div>
  );
}
