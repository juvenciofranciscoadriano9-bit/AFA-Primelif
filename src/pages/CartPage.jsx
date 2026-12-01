import { ShoppingBag, ChevronLeft, Plus, Minus, Trash2, Phone, Lock } from 'lucide-react';
import { SITE } from '../config/site.js';
import { formatMT, getProduct, getDisplayName } from '../utils/products.js';
import { openWhatsApp, buildCartWhatsAppMessage } from '../utils/whatsapp.js';
import { ProductVisual } from '../components/ProductCard.jsx';

export function CartPage({ cart, goTo, updateQty, removeFromCart, cartTotal }) {
  return (
    <div className="max-w-5xl mx-auto px-5 md:px-8 py-10">
      <h1 className="font-display text-3xl md:text-4xl mb-8">O seu carrinho</h1>
      {cart.length === 0 ? (
        <div className="text-center py-20">
          <ShoppingBag size={40} className="mx-auto mb-4" style={{ color: 'var(--line)' }} />
          <p className="text-ink-soft mb-6" style={{ color: 'var(--ink-soft)' }}>O seu carrinho está vazio.</p>
          <button onClick={() => goTo('products')} className="btn-primary">Continuar comprando</button>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-10">
          <div className="md:col-span-2 flex flex-col gap-4">
            {cart.map((item) => {
              const product = getProduct(item.productId);
              if (!product) return null;
              return (
                <div key={item.productId} className="card p-4 flex items-center gap-4">
                  <button onClick={() => goTo('product-detail', { productId: product.id })} className="w-20 h-20 flex items-center justify-center rounded-xl flex-shrink-0 overflow-hidden" style={{ background: 'var(--bg-soft)' }}>
                    <ProductVisual product={product} className="w-full h-full object-contain" fallbackClassName="w-14 h-16" uidPrefix="cart" />
                  </button>
                  <div className="flex-1 min-w-0">
                    <button onClick={() => goTo('product-detail', { productId: product.id })} className="font-medium text-sm text-left block truncate">{getDisplayName(product)}</button>
                    <div className="text-sm text-ink-soft" style={{ color: 'var(--ink-soft)' }}>{formatMT(product.price)}</div>
                    <div className="flex items-center border rounded-full mt-2 w-fit" style={{ borderColor: 'var(--line)' }}>
                      <button onClick={() => updateQty(item.productId, item.qty - 1)} className="p-2" aria-label="Diminuir quantidade"><Minus size={12} /></button>
                      <span className="w-6 text-center text-xs font-medium">{item.qty}</span>
                      <button onClick={() => updateQty(item.productId, Math.min(99, item.qty + 1))} className="p-2" aria-label="Aumentar quantidade"><Plus size={12} /></button>
                    </div>
                  </div>
                  <div className="text-right flex flex-col items-end gap-2 flex-shrink-0">
                    <div className="font-medium text-sm">{formatMT(product.price * item.qty)}</div>
                    <button onClick={() => removeFromCart(item.productId)} aria-label="Remover produto" className="text-ink-soft hover:text-rose-500" style={{ color: 'var(--ink-soft)' }}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              );
            })}
            <button onClick={() => goTo('products')} className="text-sm font-medium text-primary flex items-center gap-1 mt-2" style={{ color: 'var(--primary)' }}>
              <ChevronLeft size={14} /> Continuar comprando
            </button>
          </div>

          <div className="card p-6 h-fit">
            <h2 className="font-display text-xl mb-4">Resumo</h2>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-ink-soft" style={{ color: 'var(--ink-soft)' }}>Subtotal</span>
              <span>{formatMT(cartTotal)}</span>
            </div>
            <div className="flex justify-between text-sm mb-4">
              <span className="text-ink-soft" style={{ color: 'var(--ink-soft)' }}>Entrega</span>
              <span>{cartTotal >= SITE.freeShippingThreshold ? 'Grátis' : 'A calcular no checkout'}</span>
            </div>
            {cartTotal < SITE.freeShippingThreshold && (
              <div className="text-xs mb-4 px-3 py-2 rounded-lg" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>
                Faltam {formatMT(SITE.freeShippingThreshold - cartTotal)} para entrega grátis.
              </div>
            )}
            <div className="flex justify-between font-medium text-base border-t pt-4 mb-6" style={{ borderColor: 'var(--line)' }}>
              <span>Total</span>
              <span>{formatMT(cartTotal)}</span>
            </div>
            <button onClick={() => goTo('checkout')} className="btn-primary w-full justify-center">Finalizar compra</button>
            <button
              onClick={() => openWhatsApp(buildCartWhatsAppMessage(cart, cartTotal))}
              aria-label="Enviar pedido pelo WhatsApp"
              className="w-full justify-center flex items-center gap-2 rounded-full py-3 text-sm font-medium text-white mt-3"
              style={{ background: '#25D366' }}
            >
              <Phone size={16} /> Enviar pedido pelo WhatsApp
            </button>
            <div className="flex items-center justify-center gap-1.5 text-xs mt-4" style={{ color: 'var(--ink-soft)' }}>
              <Lock size={12} /> Os seus dados são usados apenas para esta encomenda
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
