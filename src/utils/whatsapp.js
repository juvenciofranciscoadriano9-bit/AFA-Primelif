import { SITE } from '../config/site.js';
import { formatMT, getProduct, getDisplayName } from './products.js';

/* Ponto único para gerar links wa.me (produto, carrinho, checkout, contacto, botão flutuante). */
export function buildWhatsAppUrl(message = '') {
  const digits = String(SITE.whatsapp || SITE.phone || '').replace(/\D/g, '');
  if (!digits) return '#';
  return `https://wa.me/${digits}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
}

export function openWhatsApp(message) {
  if (typeof window === 'undefined') return;
  window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
}

export function buildProductWhatsAppMessage(product, qty) {
  return `Olá ${SITE.name}! Tenho interesse neste produto:\n\nProduto: ${getDisplayName(product)}\nQuantidade: ${qty}\nPreço: ${formatMT(product.price)}\n\nGostaria de saber mais informações.`;
}

export function buildCartWhatsAppMessage(cart, cartTotal, form) {
  const lines = [];
  lines.push(`Olá ${SITE.name}! Quero fazer uma encomenda.`, '', 'Produtos:');
  cart.forEach((item, idx) => {
    const product = getProduct(item.productId);
    if (!product) return;
    lines.push(`${idx + 1}. ${getDisplayName(product)}`, `Quantidade: ${item.qty}`, `Preço: ${formatMT(product.price)}`, '');
  });
  lines.push(`Total: ${formatMT(cartTotal)}`);
  if (form) {
    lines.push('', 'Dados do cliente:', `Nome: ${form.fullName}`, `Telefone: ${form.phone}`, `Cidade: ${form.city}`, `Bairro: ${form.neighborhood}`, `Endereço: ${form.address}`);
    if (form.reference) lines.push(`Referência: ${form.reference}`);
    if (form.notes) lines.push(`Observação: ${form.notes}`);
  }
  lines.push('', 'Obrigado.');
  return lines.join('\n');
}

export function buildContactWhatsAppMessage(form) {
  return `Olá ${SITE.name}!\n\nNome: ${form.name}\nTelefone: ${form.phone}\n\nMensagem:\n${form.message}`;
}
