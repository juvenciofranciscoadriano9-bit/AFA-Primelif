import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { PRODUCTS } from '../data/products.js';
import { CATEGORIES, ACTIVE_CATEGORIES } from '../data/siteData.js';
import { SEGMENTS } from '../config/validation.js';
import { useDebouncedValue } from '../hooks/useDebouncedValue.js';
import { ProductCard } from '../components/ProductCard.jsx';

/* Palavras de pesquisa: sem acentos, em minúsculas e no singular simples.
   "locao" encontra "Loções", "serum" encontra "Séruns", "cremes" encontra "Creme". */
const matchesAll = (queryWords, productWords) =>
  queryWords.every((q) => productWords.some((w) => w.startsWith(q)));

const toWords = (text) =>
  String(text || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
    .map((w) => w.replace(/[oa]es$/, 'ao').replace(/s$/, ''));

/* NOTA: o App.jsx usa `key` nesta página, por isso cada vez que o cliente navega para "products"
   (menu, categoria, pesquisa, favoritos) a página nasce de novo com os filtros iniciais certos.
   Antes havia 3 useEffect a copiar as props para o estado e os filtros podiam ficar "presos". */
export function ProductsPage({ goTo, onAdd, onToggleFav, favorites, onOpen, initialCategory, initialSegment, initialSearch, initialFavorites }) {
  const [search, setSearch] = useState(initialSearch || '');
  const [segment, setSegment] = useState(initialSegment || 'all');
  const [category, setCategory] = useState(initialCategory || 'all');
  const [priceRange, setPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState('relevance');
  const [onlyFavorites, setOnlyFavorites] = useState(Boolean(initialFavorites));

  const debouncedSearch = useDebouncedValue(search, 200);

  const visibleCategories = useMemo(
    () => (segment === 'all' ? ACTIVE_CATEGORIES : ACTIVE_CATEGORIES.filter((c) => c.segment === segment)),
    [segment]
  );

  const queryWords = toWords(debouncedSearch);
  const searchText = (p) =>
    [p.name, ...(p.variants || []).flatMap((v) => [v.name, v.label]), CATEGORIES.find((c) => c.id === p.category)?.name].join(' ');

  const filtered = useMemo(() => {
    let list = PRODUCTS.filter((p) => {
      const matchesSegment = segment === 'all' || p.segment === segment;
      const matchesCategory = category === 'all' || p.category === category;
      const matchesSearch = queryWords.length === 0 || matchesAll(queryWords, toWords(searchText(p)));
      const matchesFavorite = !onlyFavorites || favorites.includes(p.id);
      const matchesPrice =
        priceRange === 'all' ||
        (priceRange === 'low' && p.price < 700) ||
        (priceRange === 'mid' && p.price >= 700 && p.price <= 1200) ||
        (priceRange === 'high' && p.price > 1200);
      return matchesSegment && matchesCategory && matchesSearch && matchesPrice && matchesFavorite;
    });
    if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'popular') list = [...list].sort((a, b) => b.reviews - a.reviews);
    return list;
  }, [segment, category, debouncedSearch, priceRange, sortBy, onlyFavorites, favorites]);

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-8 py-10">
      <div className="mb-8">
        <span className="text-xs uppercase tracking-widest" style={{ color: 'var(--accent)' }}>Catálogo</span>
        <h1 className="font-display text-3xl md:text-4xl mt-1">Todos os produtos</h1>
      </div>

      <div className="flex items-center gap-2 bg-white border rounded-full px-4 py-2.5 mb-6 max-w-md" style={{ borderColor: 'var(--line)' }}>
        <Search size={16} className="text-ink-soft" style={{ color: 'var(--ink-soft)' }} />
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Pesquisar produtos..." className="flex-1 outline-none bg-transparent text-sm" />
      </div>

      <div className="flex flex-wrap gap-2 mb-3">
        <button onClick={() => { setSegment('all'); setCategory('all'); }} className={`chip ${segment === 'all' ? 'active' : ''}`}>Todos os segmentos</button>
        {SEGMENTS.map((s) => (
          <button key={s.id} onClick={() => { setSegment(s.id); setCategory('all'); }} className={`chip ${segment === s.id ? 'active' : ''}`}>{s.name}</button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <button onClick={() => setCategory('all')} className={`chip ${category === 'all' ? 'active' : ''}`}>Todas as categorias</button>
        <button onClick={() => setOnlyFavorites((v) => !v)} aria-pressed={onlyFavorites} className={`chip ${onlyFavorites ? 'active' : ''}`}>
          Só favoritos ({favorites.length})
        </button>
        {visibleCategories.map((c) => (
          <button key={c.id} onClick={() => setCategory(c.id)} className={`chip ${category === c.id ? 'active' : ''}`}>{c.name}</button>
        ))}
      </div>

      {segment === 'saude' && (
        <p className="text-xs text-ink-soft mb-4 max-w-2xl" style={{ color: 'var(--ink-soft)' }}>
          Os suplementos não substituem uma dieta variada e equilibrada nem um estilo de vida saudável. Consulte um profissional de saúde antes de iniciar qualquer suplementação.
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3 mb-8 pb-6 border-b" style={{ borderColor: 'var(--line)' }}>
        <div className="flex items-center gap-2">
          <label className="text-xs text-ink-soft" style={{ color: 'var(--ink-soft)' }}>Preço</label>
          <select value={priceRange} onChange={(e) => setPriceRange(e.target.value)} className="input-field py-2 text-sm w-auto">
            <option value="all">Todos os preços</option>
            <option value="low">Até 700 MT</option>
            <option value="mid">700 MT – 1.200 MT</option>
            <option value="high">Acima de 1.200 MT</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-xs text-ink-soft" style={{ color: 'var(--ink-soft)' }}>Ordenar</label>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="input-field py-2 text-sm w-auto">
            <option value="relevance">Relevância</option>
            <option value="price-asc">Menor preço</option>
            <option value="price-desc">Maior preço</option>
            <option value="popular">Mais populares</option>
          </select>
        </div>
        <span className="text-xs text-ink-soft ml-auto" style={{ color: 'var(--ink-soft)' }}>{filtered.length} produto(s)</span>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20 text-ink-soft" style={{ color: 'var(--ink-soft)' }}>
          {onlyFavorites && favorites.length === 0
            ? 'Ainda não tem favoritos. Toque no coração de um produto para o guardar aqui.'
            : 'Nenhum produto encontrado. Tente ajustar a pesquisa ou os filtros.'}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} onAdd={onAdd} onToggleFav={onToggleFav} isFav={favorites.includes(p.id)} onOpen={onOpen} />
          ))}
        </div>
      )}
    </div>
  );
}
