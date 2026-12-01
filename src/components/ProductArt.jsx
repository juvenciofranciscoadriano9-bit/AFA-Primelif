import { TONES } from '../config/validation.js';

export function ProductArt({ variant = 'jar', tone = 'olive', uid = 'a', className = '' }) {
  const t = TONES[tone] || TONES.olive;
  const gid = `g-${uid}`;
  return (
    <svg viewBox="0 0 200 220" className={className} role="img" aria-label="Ilustração do produto">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={t.light} />
          <stop offset="100%" stopColor={t.dark} />
        </linearGradient>
      </defs>
      {variant === 'jar' && (
        <g>
          <ellipse cx="100" cy="206" rx="55" ry="8" fill="#000" opacity="0.06" />
          <rect x="50" y="80" width="100" height="105" rx="18" fill={`url(#${gid})`} />
          <rect x="45" y="55" width="110" height="30" rx="10" fill={t.dark} />
          <rect x="55" y="50" width="90" height="12" rx="6" fill="#f6f1e7" opacity="0.85" />
          <path d="M75 130 Q100 115 125 130 Q100 145 75 130 Z" fill="#f6f1e7" opacity="0.3" />
        </g>
      )}
      {variant === 'dropper' && (
        <g>
          <ellipse cx="100" cy="206" rx="38" ry="7" fill="#000" opacity="0.06" />
          <path d="M75 90 Q75 75 100 75 Q125 75 125 90 L122 190 Q122 200 100 200 Q78 200 78 190 Z" fill={`url(#${gid})`} />
          <rect x="88" y="35" width="24" height="45" rx="6" fill={t.dark} />
          <rect x="93" y="18" width="14" height="20" rx="4" fill="#2a2118" />
          <path d="M84 122 Q100 110 116 122" stroke="#f6f1e7" strokeWidth="2" fill="none" opacity="0.45" />
        </g>
      )}
      {variant === 'pump' && (
        <g>
          <ellipse cx="100" cy="206" rx="42" ry="7" fill="#000" opacity="0.06" />
          <rect x="65" y="85" width="70" height="105" rx="14" fill={`url(#${gid})`} />
          <rect x="80" y="55" width="40" height="35" rx="8" fill={t.dark} />
          <rect x="93" y="25" width="14" height="32" rx="5" fill="#2a2118" />
          <rect x="88" y="16" width="24" height="10" rx="4" fill="#2a2118" />
        </g>
      )}
      {variant === 'bottle' && (
        <g>
          <ellipse cx="100" cy="206" rx="45" ry="8" fill="#000" opacity="0.06" />
          <rect x="62" y="70" width="76" height="122" rx="14" fill={`url(#${gid})`} />
          <rect x="70" y="82" width="60" height="46" rx="6" fill="#f6f1e7" opacity="0.85" />
          <rect x="80" y="45" width="40" height="30" rx="6" fill={t.dark} />
          <rect x="86" y="30" width="28" height="18" rx="4" fill="#2a2118" />
          <circle cx="88" cy="150" r="4" fill="#f6f1e7" opacity="0.6" />
          <circle cx="100" cy="160" r="4" fill="#f6f1e7" opacity="0.6" />
          <circle cx="112" cy="150" r="4" fill="#f6f1e7" opacity="0.6" />
        </g>
      )}
      {variant === 'kit' && (
        <g>
          <ellipse cx="100" cy="206" rx="62" ry="8" fill="#000" opacity="0.06" />
          <rect x="34" y="95" width="132" height="95" rx="10" fill={t.dark} />
          <rect x="34" y="95" width="132" height="18" fill={t.light} opacity="0.5" />
          <rect x="58" y="120" width="26" height="55" rx="6" fill={`url(#${gid})`} />
          <rect x="92" y="112" width="18" height="63" rx="9" fill="#f6f1e7" opacity="0.9" />
          <rect x="118" y="125" width="28" height="50" rx="6" fill={`url(#${gid})`} />
        </g>
      )}
      <path d="M38 42 Q54 20 76 30 Q64 44 38 42 Z" fill={t.light} opacity="0.4" />
    </svg>
  );
}
