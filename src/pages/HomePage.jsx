import { Leaf, ArrowRight, ChevronRight, Check } from 'lucide-react';
import { PRODUCTS } from '../data/products.js';
import { ACTIVE_CATEGORIES, REVIEWS, BENEFITS } from '../data/siteData.js';
import { SITE } from '../config/site.js';
import { ProductArt } from '../components/ProductArt.jsx';
import { ProductCard } from '../components/ProductCard.jsx';
import { Stars } from '../components/Stars.jsx';
import { Avatar } from '../components/Avatar.jsx';
import { Newsletter } from '../components/Newsletter.jsx';

export function Hero({ goTo }) {
  return (
    <section className="relative overflow-hidden" style={{ background: 'linear-gradient(180deg, var(--bg) 0%, var(--bg-soft) 100%)' }}>
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-widest px-3 py-1.5 rounded-full mb-6" style={{ background: 'var(--primary-soft)', color: 'var(--primary)' }}>
            <Leaf size={13} /> {SITE.taglineEN}
          </span>
          <h1 className="font-display text-4xl md:text-6xl leading-[1.08] mb-5" style={{ color: 'var(--ink)' }}>
            Saúde e beleza<br />em um único lugar.
          </h1>
          <p className="text-sm text-ink-soft mb-2" style={{ color: 'var(--ink-soft)' }}>
            {SITE.name} é a loja digital da <strong>{SITE.companyName}</strong>.
          </p>
          <p className="text-base md:text-lg text-ink-soft max-w-md mb-8" style={{ color: 'var(--ink-soft)' }}>
            Produtos selecionados para cuidar de você todos os dias.
          </p>
          <div className="flex flex-wrap gap-3">
            <button onClick={() => goTo('products', { segment: 'beleza' })} className="btn-primary">Explorar beleza <ArrowRight size={16} /></button>
            <button onClick={() => goTo('products', { segment: 'saude' })} className="btn-secondary">Explorar saúde <ArrowRight size={16} /></button>
          </div>
        </div>
        <div className="relative flex items-center justify-center">
          <div className="absolute w-72 h-72 md:w-96 md:h-96 rounded-full" style={{ background: 'var(--primary-soft)', filter: 'blur(0px)' }} />
          <div className="relative grid grid-cols-2 gap-6 md:gap-8">
            <ProductArt variant="jar" tone="olive" uid="hero1" className="w-32 md:w-44 mt-8" />
            <ProductArt variant="dropper" tone="ochre" uid="hero2" className="w-28 md:w-36" />
            <ProductArt variant="pump" tone="rose" uid="hero3" className="w-28 md:w-36" />
            <ProductArt variant="kit" tone="ink" uid="hero4" className="w-32 md:w-44 -mt-4" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function SegmentsSection({ goTo }) {
  return (
    <section className="max-w-7xl mx-auto px-5 md:px-8 py-16">
      <div className="grid md:grid-cols-2 gap-6">
        <button
          onClick={() => goTo('products', { segment: 'beleza' })}
          className="card p-8 text-left flex flex-col gap-3 hover:shadow-md transition-shadow"
          style={{ background: 'linear-gradient(135deg, var(--accent-soft), #fff)' }}
        >
          <ProductArt variant="dropper" tone="rose" uid="seg-beleza" className="w-16 h-16" />
          <div className="font-display text-2xl">Cuidados de Beleza</div>
          <p className="text-sm text-ink-soft" style={{ color: 'var(--ink-soft)' }}>Cremes, séruns, óleos e rituais de cuidado para a sua pele.</p>
          <span className="text-sm font-medium flex items-center gap-1" style={{ color: 'var(--primary)' }}>Explorar beleza <ArrowRight size={14} /></span>
        </button>
        <button
          onClick={() => goTo('products', { segment: 'saude' })}
          className="card p-8 text-left flex flex-col gap-3 hover:shadow-md transition-shadow"
          style={{ background: 'linear-gradient(135deg, var(--primary-soft), #fff)' }}
        >
          <ProductArt variant="bottle" tone="olive" uid="seg-saude" className="w-16 h-16" />
          <div className="font-display text-2xl">Saúde & Bem-estar</div>
          <p className="text-sm text-ink-soft" style={{ color: 'var(--ink-soft)' }}>Vitaminas, proteínas e suplementos para o seu dia a dia.</p>
          <span className="text-sm font-medium flex items-center gap-1" style={{ color: 'var(--primary)' }}>Explorar saúde <ArrowRight size={14} /></span>
        </button>
      </div>
    </section>
  );
}

export function CategoriesSection({ goTo }) {
  return (
    <section id="categorias" className="max-w-7xl mx-auto px-5 md:px-8 py-16">
      <div className="flex items-end justify-between mb-8">
        <div>
          <span className="text-xs uppercase tracking-widest text-accent" style={{ color: 'var(--accent)' }}>Explorar</span>
          <h2 className="font-display text-3xl md:text-4xl mt-1">Categorias</h2>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-5">
        {ACTIVE_CATEGORIES.map((c) => (
          <button key={c.id} onClick={() => goTo('products', { category: c.id, segment: c.segment })} className="card p-5 flex flex-col items-center text-center gap-3 hover:shadow-md transition-shadow">
            <ProductArt variant={c.variant} tone={c.tone} uid={`cat-${c.id}`} className="w-16 h-16" />
            <div>
              <div className="font-display text-lg">{c.name}</div>
              <div className="text-xs text-ink-soft mt-1" style={{ color: 'var(--ink-soft)' }}>{c.desc}</div>
            </div>
            <span className="text-xs font-medium text-primary flex items-center gap-1" style={{ color: 'var(--primary)' }}>Ver produtos <ChevronRight size={13} /></span>
          </button>
        ))}
      </div>
    </section>
  );
}

export function ProductsRow({ id, eyebrow, title, products, onAdd, onToggleFav, favorites, onOpen }) {
  return (
    <section id={id} className="max-w-7xl mx-auto px-5 md:px-8 py-16">
      <div className="mb-8">
        <span className="text-xs uppercase tracking-widest" style={{ color: 'var(--accent)' }}>{eyebrow}</span>
        <h2 className="font-display text-3xl md:text-4xl mt-1">{title}</h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} onAdd={onAdd} onToggleFav={onToggleFav} isFav={favorites.includes(p.id)} onOpen={onOpen} />
        ))}
      </div>
    </section>
  );
}

export function PromoBanner({ goTo }) {
  return (
    <section className="max-w-7xl mx-auto px-5 md:px-8">
      <div className="rounded-3xl overflow-hidden relative p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8" style={{ background: 'var(--primary-dark)' }}>
        <div className="text-white text-center md:text-left">
          <span className="text-xs uppercase tracking-widest opacity-70">Oferta por tempo limitado</span>
          <h2 className="font-display text-3xl md:text-4xl mt-2 max-w-md">Cuide de si por menos.</h2>
          <p className="opacity-80 mt-2 text-sm md:text-base">Até 20% de desconto em cosméticos e suplementos selecionados.</p>
          <button onClick={() => goTo('products')} className="btn-cream mt-6">Ver ofertas <ArrowRight size={16} /></button>
        </div>
        <div className="flex gap-4 md:gap-6">
          <ProductArt variant="jar" tone="ochre" uid="promo1" className="w-24 md:w-32" />
          <ProductArt variant="dropper" tone="olive" uid="promo2" className="w-24 md:w-32" />
        </div>
      </div>
    </section>
  );
}

export function BenefitsSection() {
  return (
    <section className="max-w-7xl mx-auto px-5 md:px-8 py-16">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {BENEFITS.map((b) => (
          <div key={b.title} className="text-center flex flex-col items-center gap-3">
            <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: 'var(--primary-soft)' }}>
              <b.icon size={20} style={{ color: 'var(--primary)' }} />
            </div>
            <div className="font-display text-base">{b.title}</div>
            <div className="text-xs text-ink-soft" style={{ color: 'var(--ink-soft)' }}>{b.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ReviewsSection() {
  return (
    <section className="py-16" style={{ background: 'var(--bg-soft)' }}>
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="mb-8">
          <span className="text-xs uppercase tracking-widest" style={{ color: 'var(--accent)' }}>Testemunhos</span>
          <h2 className="font-display text-3xl md:text-4xl mt-1">O que dizem as nossas clientes</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {REVIEWS.map((r) => (
            <div key={r.name} className="card p-5 flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <Avatar initials={r.initials} tone={r.tone} />
                <div>
                  <div className="font-medium text-sm">{r.name}</div>
                  <Stars rating={r.rating} size={12} />
                </div>
              </div>
              <p className="text-sm text-ink-soft leading-relaxed" style={{ color: 'var(--ink-soft)' }}>&ldquo;{r.comment}&rdquo;</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomePage(props) {
  const featured = PRODUCTS.slice(0, 8);
  const bestSellers = PRODUCTS.filter((p) => p.tag === 'Mais vendido');
  const supplementsHighlight = PRODUCTS.filter((p) => p.segment === 'saude').slice(0, 4);
  return (
    <>
      <Hero goTo={props.goTo} />
      <SegmentsSection goTo={props.goTo} />
      <CategoriesSection goTo={props.goTo} />
      <ProductsRow id="destaques" eyebrow="Seleção" title="Produtos em destaque" products={featured} {...props} />
      <PromoBanner goTo={props.goTo} />
      {bestSellers.length > 0 && (
        <ProductsRow id="mais-vendidos" eyebrow="Populares" title="Mais vendidos" products={bestSellers} {...props} />
      )}
      <ProductsRow id="suplementos" eyebrow="Saúde & Bem-estar" title="Suplementos em destaque" products={supplementsHighlight} {...props} />
      <BenefitsSection />
      <ReviewsSection />
      <Newsletter />
    </>
  );
}
