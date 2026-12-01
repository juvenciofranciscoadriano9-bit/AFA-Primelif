import { Star } from 'lucide-react';

export function Stars({ rating, size = 14 }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} de 5 estrelas`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          style={{
            fill: i <= Math.round(rating) ? 'var(--accent)' : 'transparent',
            color: i <= Math.round(rating) ? 'var(--accent)' : 'var(--line)',
          }}
        />
      ))}
    </div>
  );
}
