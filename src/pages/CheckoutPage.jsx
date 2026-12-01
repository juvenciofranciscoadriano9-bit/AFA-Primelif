import { useState } from 'react';
import { Phone, Lock, ShoppingBag, ShieldCheck, AlertCircle } from 'lucide-react';
import { SITE } from '../config/site.js';
import { formatMT, getProduct, getDisplayName } from '../utils/products.js';
import { openWhatsApp, buildCartWhatsAppMessage } from '../utils/whatsapp.js';
import { validateCheckoutForm } from '../utils/validators.js';

export function CheckoutPage({ cart, cartTotal, goTo, onConfirmOrder }) {
  const [form, setForm] = useState({
    fullName: '', phone: '', city: '', neighborhood: '', address: '', reference: '', notes: '',
  });
  const [errors, setErrors] = useState({});
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateCheckoutForm(form);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      // Campo obrigatório vazio/inválido: não abre o WhatsApp, mostra o erro e foca o primeiro campo.
      const firstKey = Object.keys(newErrors)[0];
      document.querySelector(`[name="${firstKey}"]`)?.focus();
      return;
    }
    // IMPORTANTE: o WhatsApp tem de abrir AQUI, diretamente no clique. Antes abria dentro de um
    // setTimeout de 500 ms e os telemóveis/navegadores (Safari, Chrome mobile) bloqueavam a janela,
    // mas a loja esvaziava o carrinho e dizia "Pedido recebido" na mesma.
    const message = buildCartWhatsAppMessage(cart, cartTotal, form);
    openWhatsApp(message);
    // Não há pagamento online: o pagamento é combinado diretamente pelo WhatsApp.
    onConfirmOrder(form, message);
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-5 py-20 text-center">
        <p className="text-ink-soft mb-6" style={{ color: 'var(--ink-soft)' }}>O seu carrinho está vazio.</p>
        <button onClick={() => goTo('products')} className="btn-primary">Ver produtos</button>
      </div>
    );
  }

  const field = (label, key, type = 'text') => (
    <div>
      <label htmlFor={key} className="text-xs font-medium block mb-1.5">{label}</label>
      <input
        id={key}
        name={key}
        type={type}
        autoComplete="on"
        value={form[key]}
        onChange={(e) => set(key, e.target.value)}
        className="input-field"
        aria-invalid={!!errors[key]}
        aria-describedby={errors[key] ? `${key}-error` : undefined}
        style={errors[key] ? { borderColor: 'var(--rose)' } : {}}
      />
      {errors[key] && (
        <span id={`${key}-error`} className="text-xs flex items-center gap-1 mt-1" style={{ color: 'var(--rose)' }}>
          <AlertCircle size={12} /> {errors[key]}
        </span>
      )}
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-5 md:px-8 py-10">
      <h1 className="font-display text-3xl md:text-4xl mb-8">Finalizar compra</h1>
      <div className="grid md:grid-cols-3 gap-10">
        <form onSubmit={handleSubmit} className="md:col-span-2 flex flex-col gap-5">
          <div className="grid sm:grid-cols-2 gap-5">
            {field('Nome completo', 'fullName')}
            {field('Telefone / WhatsApp', 'phone', 'tel')}
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {field('Cidade', 'city')}
            {field('Bairro', 'neighborhood')}
          </div>
          {field('Endereço de entrega', 'address')}
          <div>
            <label htmlFor="reference" className="text-xs font-medium block mb-1.5">Referência do endereço (opcional)</label>
            <input id="reference" name="reference" type="text" value={form.reference} onChange={(e) => set('reference', e.target.value)} className="input-field" />
          </div>
          <div>
            <label htmlFor="notes" className="text-xs font-medium block mb-1.5">Observações (opcional)</label>
            <textarea id="notes" name="notes" value={form.notes} onChange={(e) => set('notes', e.target.value)} className="input-field" rows={3} />
          </div>

          <div className="card p-4 flex items-start gap-3" style={{ borderColor: 'var(--primary)', borderWidth: 1 }}>
            <Phone size={18} className="mt-0.5 flex-shrink-0" style={{ color: 'var(--primary)' }} />
            <div className="text-sm">
              <div className="font-medium mb-1">Combinamos o pagamento consigo</div>
              <div className="text-ink-soft" style={{ color: 'var(--ink-soft)' }}>
                Ao confirmar, vamos abrir o WhatsApp com o resumo da sua encomenda. Combinamos consigo a forma de pagamento e a entrega diretamente pelo número{' '}
                <strong>{SITE.whatsapp}</strong>. Não é feito nenhum pagamento online.
              </div>
            </div>
          </div>

          <div className="flex items-start gap-2 text-xs text-ink-soft" style={{ color: 'var(--ink-soft)' }}>
            <Lock size={13} className="mt-0.5 flex-shrink-0" />
            Os seus dados são usados apenas para processar esta encomenda. Não é necessário email.
          </div>

          <button type="submit" className="btn-primary justify-center mt-2" style={{ background: '#25D366', borderColor: '#25D366' }}>
            <ShoppingBag size={16} /> Enviar encomenda pelo WhatsApp
          </button>
        </form>

        <div className="card p-6 h-fit">
          <h2 className="font-display text-xl mb-4">Resumo do pedido</h2>
          <div className="flex flex-col gap-3 mb-4">
            {cart.map((item) => {
              const product = getProduct(item.productId);
              if (!product) return null;
              return (
                <div key={item.productId} className="flex justify-between text-sm">
                  <span className="text-ink-soft" style={{ color: 'var(--ink-soft)' }}>{getDisplayName(product)} × {item.qty}</span>
                  <span>{formatMT(product.price * item.qty)}</span>
                </div>
              );
            })}
          </div>
          <div className="flex justify-between font-medium text-base border-t pt-4" style={{ borderColor: 'var(--line)' }}>
            <span>Total</span>
            <span>{formatMT(cartTotal)}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs mt-4 pt-4 border-t" style={{ color: 'var(--ink-soft)', borderColor: 'var(--line)' }}>
            <ShieldCheck size={13} /> Compra protegida · Pagamento combinado diretamente consigo
          </div>
        </div>
      </div>
    </div>
  );
}
