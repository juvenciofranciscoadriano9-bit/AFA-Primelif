import { Check, AlertCircle } from 'lucide-react';

export function Toast({ message }) {
  /* Suporta string legada ou { message, type } */
  const text = typeof message === 'string' ? message : message?.message;
  const type = typeof message === 'string' ? 'success' : (message?.type || 'success');
  if (!text) return null;
  const isError = type === 'error';
  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 toast-anim" role="status" aria-live="polite">
      <div
        className="bg-white shadow-lg rounded-full px-5 py-3 flex items-center gap-2 text-sm font-medium border"
        style={{ borderColor: isError ? 'var(--rose)' : 'var(--line)' }}
      >
        {isError ? <AlertCircle size={15} style={{ color: 'var(--rose)' }} /> : <Check size={15} style={{ color: 'var(--primary)' }} />}
        {text}
      </div>
    </div>
  );
}
