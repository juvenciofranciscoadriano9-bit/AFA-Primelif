import { PRODUCTS } from '../data/products.js';
import { SITE } from '../config/site.js';

export function formatMT(value) {
  const amount = Number(value) || 0;
  return `${amount.toLocaleString('pt-PT')} ${SITE.currency}`;
}

/* Produto "pai" (o que aparece nas grelhas). Se `id` for o id de uma variante, devolve o pai dela. */
export function getParentProduct(id) {
  return (
    PRODUCTS.find((p) => p.id === id) ||
    PRODUCTS.find((p) => p.variants?.some((v) => v.id === id))
  );
}

/* Procura um produto OU uma variante pelo id.
   Para uma variante devolve pai + variante fundidos (a variante sobrepõe os campos do pai),
   que é o que o carrinho guarda (productId = id da variante). */
export function getProduct(id) {
  const product = PRODUCTS.find((p) => p.id === id);
  if (product) return product;

  const parent = PRODUCTS.find((p) => p.variants?.some((v) => v.id === id));
  const variant = parent?.variants?.find((v) => v.id === id);
  return parent && variant ? { ...parent, ...variant, variants: parent.variants } : undefined;
}

/* Nome a mostrar no carrinho / WhatsApp / avisos. Uma variante pode ter `fullName` (ex.: "Creme SADOER Kojic Acid"). */
export function getDisplayName(product) {
  return product?.fullName || product?.name || '';
}

/* Variante que aparece selecionada ao abrir um produto com variantes. */
export function getInitialVariantId(parent, requestedId) {
  if (!parent?.variants?.length) return null;
  if (parent.variants.some((v) => v.id === requestedId)) return requestedId;
  return (parent.variants.find((v) => v.photo === parent.photo) || parent.variants[0]).id;
}
