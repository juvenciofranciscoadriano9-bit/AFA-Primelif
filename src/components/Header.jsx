import { Search, Heart, ShoppingBag, Menu, X } from 'lucide-react';
import { LOGO_SM } from '../assets/siteAssets.js';

export function Header({ goTo, cartCount, favCount, currentSegment = 'all', mobileMenuOpen, setMobileMenuOpen, searchOpen, setSearchOpen, searchValue, setSearchValue, onSearchSubmit, currentPage }) {
  const navItems = [
    { label: 'Início', page: 'home' },
    { label: 'Beleza', page: 'products', segment: 'beleza' },
    { label: 'Saúde & Bem-estar', page: 'products', segment: 'saude' },
    { label: 'Todos os produtos', page: 'products' },
    { label: 'Sobre nós', page: 'about' },
    { label: 'Contacto', page: 'contact' },
  ];
  /* Em "products" os 3 itens (Beleza / Saúde / Todos) partilham a página: distingue-os pelo segmento. */
  const isActive = (item) =>
    currentPage === item.page && (item.page !== 'products' || (item.segment || 'all') === currentSegment);

  return (
    <header className="sticky top-0 z-40 bg-cream border-b border-line" style={{ borderColor: 'var(--line)' }}>
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <button onClick={() => goTo('home')} className="flex items-center gap-2.5" aria-label="AFA PrimeLife MZ — página inicial">
            <img src={LOGO_SM} alt="Logótipo AFA PrimeLife MZ" className="h-10 w-10 md:h-12 md:w-12 object-contain flex-shrink-0" />
            <span className="flex flex-col items-start leading-none">
              <span className="font-display text-2xl md:text-3xl tracking-wide text-ink">AFA PrimeLife</span>
              <span className="text-[10px] uppercase tracking-wide text-ink-soft" style={{ color: 'var(--ink-soft)' }}>AFA PrimeLife MZ</span>
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => goTo(item.page, { scroll: item.scroll, segment: item.segment })}
                className={`nala-underline text-sm font-medium text-ink-soft hover:text-ink ${isActive(item) ? 'active text-ink' : ''}`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2 md:gap-3">
            <button aria-label="Pesquisar" onClick={() => setSearchOpen((s) => !s)} className="p-2 rounded-full hover:bg-cream-soft text-ink">
              <Search size={20} />
            </button>
            <button aria-label="Favoritos" onClick={() => goTo('products', { favorites: true })} className="relative p-2 rounded-full hover:bg-cream-soft text-ink hidden sm:inline-flex">
              <Heart size={20} />
              {favCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-accent text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center" style={{ background: 'var(--accent)' }}>
                  {favCount}
                </span>
              )}
            </button>
            <button aria-label="Carrinho de compras" onClick={() => goTo('cart')} className="relative p-2 rounded-full hover:bg-cream-soft text-ink">
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-primary text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center" style={{ background: 'var(--primary)' }}>
                  {cartCount}
                </span>
              )}
            </button>
            <button aria-label="Menu" onClick={() => setMobileMenuOpen((s) => !s)} className="p-2 rounded-full hover:bg-cream-soft text-ink md:hidden">
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="pb-4 toast-anim">
            <form
              onSubmit={(e) => { e.preventDefault(); onSearchSubmit(); }}
              className="flex items-center gap-2 bg-white border rounded-full px-4 py-2"
              style={{ borderColor: 'var(--line)' }}
            >
              <Search size={16} className="text-ink-soft" />
              <input
                autoFocus
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="Pesquisar produtos..."
                className="flex-1 outline-none bg-transparent text-sm"
              />
              <button type="submit" className="text-xs font-medium text-primary" style={{ color: 'var(--primary)' }}>Pesquisar</button>
            </form>
          </div>
        )}
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t bg-cream toast-anim" style={{ borderColor: 'var(--line)' }}>
          <div className="flex flex-col px-5 py-3">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => { goTo(item.page, { scroll: item.scroll, segment: item.segment }); setMobileMenuOpen(false); }}
                className="text-left py-3 text-sm font-medium text-ink border-b last:border-b-0"
                style={{ borderColor: 'var(--line)' }}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => { goTo('products', { favorites: true }); setMobileMenuOpen(false); }}
              className="text-left py-3 text-sm font-medium text-ink"
            >
              Favoritos{favCount > 0 ? ` (${favCount})` : ''}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
