import { useState } from 'react';
import { MapPin, Phone, Mail, Lock, Check, AlertCircle } from 'lucide-react';
import { SITE } from '../config/site.js';
import { buildWhatsAppUrl, openWhatsApp, buildContactWhatsAppMessage } from '../utils/whatsapp.js';
import { validateContactForm } from '../utils/validators.js';

export function ContactPage() {
  /* Email NÃO é obrigatório para o cliente — apenas Nome, Telefone e Mensagem (ver secção 15 da especificação). */
  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validateContactForm(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    /* Não há backend: a mensagem é entregue pelo WhatsApp da loja (antes só ia para a consola do
       navegador e o site dizia "Mensagem recebida" sem ninguém a receber). */
    openWhatsApp(buildContactWhatsAppMessage(form));
    setSubmitted(true);
  }

  return (
    <div className="max-w-3xl mx-auto px-5 md:px-8 py-16">
      <span className="text-xs uppercase tracking-widest" style={{ color: 'var(--accent)' }}>Fale connosco</span>
      <h1 className="font-display text-3xl md:text-4xl mt-1 mb-8">Contacto</h1>
      <div className="grid md:grid-cols-2 gap-10">
        <div className="flex flex-col gap-4 text-sm">
          <div className="flex items-center gap-3"><MapPin size={16} style={{ color: 'var(--primary)' }} /> {SITE.address}</div>
          <div className="flex items-center gap-3"><Phone size={16} style={{ color: 'var(--primary)' }} /> {SITE.phone}</div>
          <div className="flex items-center gap-3"><Mail size={16} style={{ color: 'var(--primary)' }} /> {SITE.email}</div>
          <div className="flex items-center gap-3 text-ink-soft" style={{ color: 'var(--ink-soft)' }}><Lock size={16} /> Os seus dados nunca são partilhados com terceiros.</div>
          <div className="flex flex-wrap gap-3 mt-2">
            <a
              href={buildWhatsAppUrl(`Olá ${SITE.name}! Gostaria de saber mais informações sobre os produtos da loja.`)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Falar com a AFA PrimeLife pelo WhatsApp"
              className="btn-primary justify-center"
              style={{ background: '#25D366', borderColor: '#25D366' }}
            >
              <Phone size={16} /> Falar pelo WhatsApp
            </a>
            {SITE.facebook && (
              <a
                href={SITE.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visitar a página oficial do Facebook da AFA PrimeLife"
                className="btn-secondary justify-center"
              >
                Visitar Facebook
              </a>
            )}
          </div>
        </div>
        {submitted ? (
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 font-medium" style={{ color: 'var(--primary)' }}><Check size={18} /> Mensagem preparada no WhatsApp — envie-a para falarmos consigo.</div>
            <p className="text-sm text-ink-soft" style={{ color: 'var(--ink-soft)' }}>O WhatsApp não abriu? Fale connosco diretamente pelo {SITE.whatsapp}.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3" noValidate>
            <div>
              <label htmlFor="contact-name" className="sr-only">O seu nome</label>
              <input
                id="contact-name" name="name" required minLength={2} placeholder="O seu nome"
                className="input-field"
                value={form.name}
                onChange={(e) => { setForm(f => ({ ...f, name: e.target.value })); setErrors(er => ({ ...er, name: '' })); }}
                aria-invalid={!!errors.name}
                style={errors.name ? { borderColor: 'var(--rose)' } : {}}
              />
              {errors.name && <span className="text-xs mt-1 flex items-center gap-1" style={{ color: 'var(--rose)' }}><AlertCircle size={12} /> {errors.name}</span>}
            </div>
            <div>
              <label htmlFor="contact-phone" className="sr-only">O seu telefone</label>
              <input
                id="contact-phone" name="phone" required type="tel" placeholder="O seu telefone / WhatsApp"
                className="input-field"
                value={form.phone}
                onChange={(e) => { setForm(f => ({ ...f, phone: e.target.value })); setErrors(er => ({ ...er, phone: '' })); }}
                aria-invalid={!!errors.phone}
                style={errors.phone ? { borderColor: 'var(--rose)' } : {}}
              />
              {errors.phone && <span className="text-xs mt-1 flex items-center gap-1" style={{ color: 'var(--rose)' }}><AlertCircle size={12} /> {errors.phone}</span>}
            </div>
            <div>
              <label htmlFor="contact-message" className="sr-only">A sua mensagem</label>
              <textarea
                id="contact-message" name="message" required minLength={5} placeholder="A sua mensagem" rows={4}
                className="input-field"
                value={form.message}
                onChange={(e) => { setForm(f => ({ ...f, message: e.target.value })); setErrors(er => ({ ...er, message: '' })); }}
                aria-invalid={!!errors.message}
                style={errors.message ? { borderColor: 'var(--rose)' } : {}}
              />
              {errors.message && <span className="text-xs mt-1 flex items-center gap-1" style={{ color: 'var(--rose)' }}><AlertCircle size={12} /> {errors.message}</span>}
            </div>
            <button type="submit" className="btn-primary justify-center">
              <Phone size={16} /> Enviar mensagem pelo WhatsApp
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
