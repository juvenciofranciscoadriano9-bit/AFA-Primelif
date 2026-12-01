import { SITE } from '../config/site.js';
import { BENEFITS } from '../data/siteData.js';
import { LOGO_LG } from '../assets/siteAssets.js';

export function AboutPage({ goTo }) {
  return (
    <div className="max-w-4xl mx-auto px-5 md:px-8 py-16">
      <span className="text-xs uppercase tracking-widest" style={{ color: 'var(--accent)' }}>A nossa história</span>
      <h1 className="font-display text-3xl md:text-4xl mt-1 mb-6">Sobre a AFA PrimeLife</h1>

      <div className="flex items-center gap-4 mb-8 p-5 card">
        <img src={LOGO_LG} alt="Logótipo AFA PrimeLife MZ" className="h-20 w-20 object-contain flex-shrink-0" />
        <div>
          <div className="font-medium">{SITE.companyName}</div>
          <div className="text-sm text-ink-soft" style={{ color: 'var(--ink-soft)' }}>{SITE.taglineEN} · {SITE.country}</div>
          <p className="text-sm text-ink-soft mt-2" style={{ color: 'var(--ink-soft)' }}>
            <strong>{SITE.name}</strong> é a loja digital da <strong>{SITE.companyName}</strong>, a empresa proprietária desta plataforma.
          </p>
        </div>
      </div>

      <p className="text-ink-soft leading-relaxed mb-4" style={{ color: 'var(--ink-soft)' }}>
        A AFA PrimeLife nasceu da vontade de tornar o cuidado com a beleza e com a saúde acessível, elegante e responsável. Reunimos cosméticos e suplementos numa única plataforma, com informação clara e advertências apresentadas de forma transparente, para que cada pessoa possa fazer escolhas informadas sobre o seu bem-estar diário.
      </p>
      <p className="text-ink-soft leading-relaxed mb-10" style={{ color: 'var(--ink-soft)' }}>
        Cada produto é pensado com cuidado, do primeiro esboço à embalagem final, para que a sua rotina de beleza seja simples, prazerosa e confiável.
      </p>
      <div className="grid sm:grid-cols-3 gap-6 mb-10">
        {BENEFITS.slice(0, 3).map((b) => (
          <div key={b.title} className="card p-5 text-center">
            <b.icon size={20} className="mx-auto mb-2" style={{ color: 'var(--primary)' }} />
            <div className="font-medium text-sm">{b.title}</div>
          </div>
        ))}
      </div>
      <button onClick={() => goTo('products')} className="btn-primary">Explorar produtos</button>
    </div>
  );
}
