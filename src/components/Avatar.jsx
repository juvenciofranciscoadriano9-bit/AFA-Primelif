import { TONES } from '../config/validation.js';

export function Avatar({ initials, tone = 'olive', size = 44 }) {
  const t = TONES[tone] || TONES.olive;
  return (
    <div
      style={{ width: size, height: size, background: `linear-gradient(160deg, ${t.light}, ${t.dark})` }}
      className="rounded-full flex items-center justify-center text-white font-body font-medium flex-shrink-0"
    >
      {initials}
    </div>
  );
}
