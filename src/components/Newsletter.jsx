import { useState } from 'react';
import { Leaf, Check, AlertCircle } from 'lucide-react';
import { EMAIL_RE } from '../config/validation.js';
import { SITE } from '../config/site.js';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  function handleSubmit(e) {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setError('Por favor, insira um email válido.');
      return;
    }
    setError('');
    /* Não há backend: o email NÃO é guardado em lado nenhum. Em vez de dizer "registado" sem registar,
       abrimos o programa de email do cliente com a subscrição pronta a enviar para a loja.
       Quando houver backend/serviço de newsletter: substituir por await api.post('/newsletter', { email }). */
    const subject = encodeURIComponent('Subscrição de novidades');
    const body = encodeURIComponent(`Olá! Quero receber novidades e promoções da ${SITE.name}.\n\nEmail: ${email.trim()}`);
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }
  return (
    <section className="max-w-4xl mx-auto px-5 md:px-8 py-16 text-center">
      <Leaf size={22} className="mx-auto mb-4" style={{ color: 'var(--primary)' }} />
      <h2 className="font-display text-2xl md:text-3xl mb-2">Receba novidades e promoções</h2>
      <p className="text-ink-soft mb-6 text-sm" style={{ color: 'var(--ink-soft)' }}>Subscreva a nossa newsletter e seja a primeira a saber.</p>
      {submitted ? (
        <div className="flex items-center justify-center gap-2 text-sm font-medium" style={{ color: 'var(--primary)' }}>
          <Check size={16} /> Abrimos o seu programa de email — envie a mensagem para concluir a subscrição.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <div className="flex-1 flex flex-col gap-1 text-left">
            <input
              required
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError(''); }}
              placeholder="O seu email"
              className="input-field"
              aria-label="O seu email para newsletter"
              aria-invalid={!!error}
            />
            {error && <span className="text-xs flex items-center gap-1" style={{ color: 'var(--rose)' }}><AlertCircle size={12} /> {error}</span>}
          </div>
          <button type="submit" className="btn-primary justify-center">Subscrever</button>
        </form>
      )}
    </section>
  );
}
