import { SITE } from '../config/site.js';
import { buildWhatsAppUrl } from '../utils/whatsapp.js';

export function WhatsAppFloatingButton() {
  const message = `Olá ${SITE.name}! Gostaria de saber mais informações sobre os produtos da loja.`;
  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar AFA PrimeLife pelo WhatsApp"
      title="Contactar AFA PrimeLife pelo WhatsApp"
      className="fixed z-50 flex items-center justify-center rounded-full shadow-lg"
      style={{
        background: '#25D366',
        color: '#fff',
        width: '3.25rem',
        height: '3.25rem',
        right: '1.25rem',
        bottom: '1.25rem',
      }}
    >
      <svg viewBox="0 0 32 32" width="26" height="26" fill="currentColor" aria-hidden="true" focusable="false">
        <path d="M16.004 3C9.377 3 4 8.373 4 15c0 2.324.652 4.494 1.786 6.343L4 29l7.86-1.76A11.94 11.94 0 0 0 16.004 27C22.63 27 28 21.627 28 15S22.63 3 16.004 3Zm7.03 16.9c-.297.833-1.47 1.53-2.404 1.73-.64.137-1.472.246-4.28-.918-3.593-1.49-5.905-5.13-6.086-5.37-.176-.24-1.454-1.936-1.454-3.694 0-1.758.92-2.62 1.246-2.98.326-.36.71-.45.947-.45.237 0 .474.002.68.012.218.01.51-.083.798.607.297.71 1.007 2.468 1.095 2.648.089.18.148.39.03.63-.12.24-.178.39-.356.6-.178.21-.374.47-.535.63-.178.18-.363.375-.156.735.208.36.923 1.523 1.982 2.467 1.362 1.215 2.51 1.59 2.87 1.77.36.18.57.15.78-.09.208-.24.89-1.038 1.128-1.395.238-.36.475-.3.8-.18.326.12 2.07.976 2.425 1.155.356.18.593.27.68.42.089.15.089.87-.208 1.703Z" />
      </svg>
    </a>
  );
}
