import { Check, Phone } from 'lucide-react';
import { SITE } from '../config/site.js';
import { buildWhatsAppUrl } from '../utils/whatsapp.js';

export function SuccessPage({ orderNumber, whatsappMessage, goTo }) {
  return (
    <div className="max-w-lg mx-auto px-5 py-24 text-center">
      <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6" style={{ background: 'var(--primary-soft)' }}>
        <Check size={28} style={{ color: 'var(--primary)' }} />
      </div>
      <h1 className="font-display text-3xl mb-3">Pedido preparado!</h1>
      <p className="text-ink-soft mb-2" style={{ color: 'var(--ink-soft)' }}>O resumo da sua encomenda foi aberto no WhatsApp. <strong>Envie a mensagem</strong> para que possamos confirmar o pagamento e a entrega.</p>
      <p className="text-sm font-medium mb-4">Número do pedido: <span style={{ color: 'var(--primary)' }}>{orderNumber}</span></p>
      <div className="card p-4 mb-8 text-sm text-left" style={{ borderColor: 'var(--primary)' }}>
        <div className="flex items-start gap-3">
          <Phone size={16} className="flex-shrink-0 mt-0.5" style={{ color: 'var(--primary)' }} />
          <div>
            <div className="font-medium mb-1">Próximo passo</div>
            <div className="text-ink-soft" style={{ color: 'var(--ink-soft)' }}>
              Vamos entrar em contacto pelo número <strong>{SITE.whatsapp}</strong> para combinar o pagamento e agendar a entrega. Por favor, mantenha o telemóvel acessível.
            </div>
          </div>
        </div>
      </div>
      {whatsappMessage && (
        <a
          href={buildWhatsAppUrl(whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary justify-center mb-3"
          style={{ background: '#25D366' }}
        >
          <Phone size={16} /> O WhatsApp não abriu? Abrir novamente
        </a>
      )}
      <div>
        <button onClick={() => goTo('home')} className="btn-secondary">Voltar à loja</button>
      </div>
    </div>
  );
}
