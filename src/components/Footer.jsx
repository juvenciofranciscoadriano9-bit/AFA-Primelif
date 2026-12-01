import { MapPin, Phone, Mail, Lock } from 'lucide-react';
import { SITE } from '../config/site.js';
import { SEGMENTS } from '../config/validation.js';
import { buildWhatsAppUrl } from '../utils/whatsapp.js';
import { LOGO_SM } from '../assets/siteAssets.js';

export function Footer({ goTo }) {
  return (
    <footer className="text-white" style={{ background: 'var(--primary-dark)' }}>
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2.5 mb-3">
            <img src={LOGO_SM} alt="Logótipo AFA PrimeLife MZ" className="h-10 w-10 object-contain flex-shrink-0" />
            <div className="flex flex-col leading-none">
              <span className="font-display text-2xl">{SITE.name}</span>
              <span className="text-[10px] uppercase tracking-wide opacity-70">{SITE.companyName}</span>
            </div>
          </div>
          <p className="text-sm opacity-80 leading-relaxed">{SITE.name} é a loja digital da {SITE.companyName}.</p>
          <p className="text-sm opacity-80 leading-relaxed mt-1">{SITE.tagline}</p>
          <div className="flex gap-3 mt-5 text-sm opacity-90">
            <a
              href={buildWhatsAppUrl(`Olá ${SITE.name}! Gostaria de saber mais informações sobre os produtos da loja.`)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contactar AFA PrimeLife pelo WhatsApp"
              className="border border-white/25 rounded-full px-3 py-1 hover:opacity-100 opacity-90"
            >
              WhatsApp
            </a>
            {SITE.facebook && (
              <a
                href={SITE.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visitar a página oficial do Facebook da AFA PrimeLife"
                className="border border-white/25 rounded-full px-3 py-1 hover:opacity-100 opacity-90"
              >
                Facebook
              </a>
            )}
          </div>
        </div>
        <div>
          <div className="font-medium mb-4 text-sm uppercase tracking-wide opacity-70">Links rápidos</div>
          <div className="flex flex-col gap-2 text-sm opacity-90">
            <button onClick={() => goTo('home')} className="text-left hover:opacity-100 opacity-80">Início</button>
            <button onClick={() => goTo('products')} className="text-left hover:opacity-100 opacity-80">Produtos</button>
            <button onClick={() => goTo('about')} className="text-left hover:opacity-100 opacity-80">Sobre nós</button>
            <button onClick={() => goTo('contact')} className="text-left hover:opacity-100 opacity-80">Contacto</button>
          </div>
        </div>
        <div>
          <div className="font-medium mb-4 text-sm uppercase tracking-wide opacity-70">Segmentos</div>
          <div className="flex flex-col gap-2 text-sm opacity-90">
            {SEGMENTS.map((s) => (
              <button key={s.id} onClick={() => goTo('products', { segment: s.id })} className="text-left hover:opacity-100 opacity-80">{s.name}</button>
            ))}
          </div>
          <div className="font-medium mb-3 mt-6 text-sm uppercase tracking-wide opacity-70">Políticas</div>
          <div className="flex flex-col gap-2 text-sm opacity-90">
            <span className="opacity-80">Privacidade · Termos · Cookies</span>
            <span className="opacity-80">Entrega · Devolução · Trocas</span>
          </div>
        </div>
        <div>
          <div className="font-medium mb-4 text-sm uppercase tracking-wide opacity-70">Contacto</div>
          <div className="flex flex-col gap-2 text-sm opacity-90">
            <span className="flex items-center gap-2"><MapPin size={14} /> {SITE.address}</span>
            <a
              href={buildWhatsAppUrl(`Olá ${SITE.name}! Gostaria de saber mais informações sobre os produtos da loja.`)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contactar AFA PrimeLife pelo WhatsApp"
              className="flex items-center gap-2 hover:opacity-100"
            >
              <Phone size={14} /> {SITE.whatsapp} (WhatsApp)
            </a>
            <span className="flex items-center gap-2"><Mail size={14} /> {SITE.email}</span>
          </div>
          <div className="mt-5">
            <div className="text-xs uppercase tracking-wide opacity-70 mb-2">Pagamento</div>
            <div className="text-xs opacity-90">
              Combinamos consigo via WhatsApp ou pelo {SITE.whatsapp}. Sem pagamento online.
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/15 py-4 px-5 text-center text-[11px] opacity-60 max-w-4xl mx-auto leading-relaxed">
        Os suplementos alimentares não substituem uma dieta variada e equilibrada nem um estilo de vida saudável, nem se destinam a diagnosticar, tratar, curar ou prevenir qualquer doença. Consulte um profissional de saúde antes de iniciar qualquer suplementação.
      </div>
      <div className="border-t border-white/15 py-5 flex flex-col sm:flex-row items-center justify-center gap-2 text-center text-xs opacity-70">
        <span>© {new Date().getFullYear()} {SITE.companyName} — loja digital {SITE.name}. Todos os direitos reservados.</span>
        <span className="hidden sm:inline">·</span>
        <span className="flex items-center gap-1"><Lock size={11} /> Site seguro</span>
      </div>
    </footer>
  );
}
