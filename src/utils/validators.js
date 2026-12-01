import { PHONE_MZ_RE } from '../config/validation.js';

/* Tira espaços, hífenes, pontos e parênteses: "84 123 4567" -> "841234567" */
export function normalizePhone(value) {
  return String(value || '').replace(/[\s\-.()]/g, '');
}

export function isValidMozPhone(value) {
  return PHONE_MZ_RE.test(normalizePhone(value));
}

export function validateCheckoutForm(form) {
  const errors = {};
  if (!form.fullName.trim() || form.fullName.trim().length < 3) errors.fullName = 'Indique o nome completo';
  if (!isValidMozPhone(form.phone)) errors.phone = 'Indique um número de telemóvel válido de Moçambique (ex: 84 123 4567)';
  if (!form.city.trim()) errors.city = 'Campo obrigatório';
  if (!form.neighborhood.trim()) errors.neighborhood = 'Campo obrigatório';
  if (!form.address.trim() || form.address.trim().length < 5) errors.address = 'Indique um endereço válido';
  return errors;
}

export function validateContactForm(form) {
  const errors = {};
  if (!form.name.trim() || form.name.trim().length < 2) errors.name = 'Indique o seu nome';
  if (!isValidMozPhone(form.phone)) errors.phone = 'Indique um número de telemóvel válido de Moçambique (ex: 84 123 4567)';
  if (!form.message.trim() || form.message.trim().length < 5) errors.message = 'Escreva a sua mensagem';
  return errors;
}
