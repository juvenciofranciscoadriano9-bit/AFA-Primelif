export const SEGMENTS = [
  { id: 'beleza', name: 'Beleza', shortName: 'Beleza', cta: 'Explorar beleza', tone: 'rose' },
  { id: 'saude', name: 'Saúde & Bem-estar', shortName: 'Saúde', cta: 'Explorar saúde', tone: 'olive' },
];

export const TONES = {
  olive: { light: '#8a9a74', dark: '#3f4a34' },
  ochre: { light: '#e2bd85', dark: '#b8813f' },
  rose:  { light: '#e0bdb5', dark: '#b98074' },
  ink:   { light: '#8b8270', dark: '#332a1d' },
};

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* Telemóvel de Moçambique: 9 dígitos começados por 82–87, com +258/258 opcional.
   ATENÇÃO: aplicar sempre sobre o número JÁ SEM espaços/hífenes/pontos
   (use normalizePhone() de utils/validators.js). A versão antiga testava o texto com espaços
   e rejeitava o próprio exemplo "84 123 4567" mostrado no formulário. */
export const PHONE_MZ_RE = /^(?:\+?258)?8[2-7]\d{7}$/;
