import { useState } from 'react';
import { ChevronLeft, Check, Plus, Minus, Heart, ShoppingBag, Phone, AlertCircle } from 'lucide-react';
import { PRODUCTS } from '../data/products.js';
import { CATEGORIES, REVIEWS } from '../data/siteData.js';
import { getProductPhoto } from '../data/productPhotos.js';
import { formatMT, getParentProduct, getInitialVariantId, getDisplayName } from '../utils/products.js';
import { openWhatsApp, buildProductWhatsAppMessage } from '../utils/whatsapp.js';
import { ProductArt } from '../components/ProductArt.jsx';
import { ProductVisual, ProductCard } from '../components/ProductCard.jsx';
import { Stars } from '../components/Stars.jsx';
import { Avatar } from '../components/Avatar.jsx';

/* NOTA: o App.jsx usa `key={productId}` nesta página, por isso ao abrir outro produto
   (ex.: um "relacionado") a quantidade e a variante escolhida voltam ao início. */
export function ProductDetailPage({ productId, goTo, onAdd, onToggleFav, favorites, onOpen }) {
  /* `productId` pode ser o id de um produto OU de uma variante (o carrinho guarda o id da variante).
     Trabalhamos sempre com o produto "pai" + a variante escolhida. */
  const baseProduct = getParentProduct(productId);
  const [qty, setQty] = useState(1);
  const [activeVariantId, setActiveVariantId] = useState(() => getInitialVariantId(baseProduct, productId));

  if (!baseProduct) return <div className="max-w-7xl mx-auto px-5 py-20 text-center">Produto não encontrado.</div>;

  const currentVariant = baseProduct.variants?.find((v) => v.id === activeVariantId) || null;

  // O que é mostrado/comprado: pai + variante (a variante sobrepõe os campos do pai).
  const product = currentVariant ? { ...baseProduct, ...currentVariant } : baseProduct;

  const related = PRODUCTS.filter((p) => p.category === baseProduct.category && p.id !== baseProduct.id).slice(0, 4);
  const isFav = favorites.includes(baseProduct.id); // favoritos são sempre pelo id do produto pai

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-8 py-10">
      <button onClick={() => goTo('products')} className="flex items-center gap-1 text-sm text-ink-soft mb-8" style={{ color: 'var(--ink-soft)' }}>
        <ChevronLeft size={16} /> Voltar aos produtos
      </button>

      <div className="grid md:grid-cols-2 gap-10 md:gap-16 mb-16">
        <div>
          <div className="card aspect-square flex items-center justify-center p-10 mb-4 overflow-hidden" style={{ background: 'var(--bg-soft)' }}>
            {getProductPhoto(product.photo) ? (
              <ProductVisual key={product.photo} product={product} className="w-full h-full object-contain" loading="eager" uidPrefix="detail" />
            ) : (
              <ProductArt variant={product.variant} tone={product.tone} uid={`detail-${product.id}`} className="w-52 h-56" />
            )}
          </div>
          
          {/* Se houver variantes, mostramos miniaturas para trocar */}
          {baseProduct.variants && baseProduct.variants.length > 0 && (
            <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
              {baseProduct.variants.map((v) => {
                const isSelected = activeVariantId === v.id;
                return (
                  <button
                    key={v.id}
                    onClick={() => setActiveVariantId(v.id)}
                    aria-label={`Selecionar ${v.name}`}
                    className="card p-2 w-24 min-h-28 flex flex-col items-center justify-center gap-1 flex-shrink-0"
                    style={{ 
                      background: 'var(--bg-soft)', 
                      borderColor: isSelected ? 'var(--primary)' : 'var(--line)', 
                      borderWidth: isSelected ? 2 : 1 
                    }}
                  >
                    {getProductPhoto(v.photo) ? (
                      <img src={getProductPhoto(v.photo)} alt="" className="w-full h-16 object-contain" />
                    ) : (
                      <ProductArt variant={v.variant} tone={v.tone} uid={`thumb-${v.id}`} className="w-8 h-9" />
                    )}
                    <span className="text-[10px] leading-tight text-center">{v.label || v.name}</span>
                  </button>
                );
              })}
            </div>
          )}

          {getProductPhoto(product.photo) && (
            <p className="text-xs text-ink-soft mt-3" style={{ color: 'var(--ink-soft)' }}>
              {product.photo === 'lineOneGroup' ? 'Foto ilustrativa fornecida pelo fornecedor (produto em conjunto com outros da mesma marca).' : 'Foto fornecida pelo fornecedor.'}
            </p>
          )}
        </div>

        <div>
          <span className="text-xs uppercase tracking-wide text-ink-soft" style={{ color: 'var(--ink-soft)' }}>
            {CATEGORIES.find((c) => c.id === product.category)?.name}
          </span>
          <h1 className="font-display text-3xl md:text-4xl mt-1 mb-3">
            {baseProduct.name}
            {currentVariant && !currentVariant.name.toLowerCase().includes(baseProduct.name.toLowerCase()) ? ` – ${currentVariant.name}` : ''}
          </h1>
          {product.reviews > 0 && (
            <div className="flex items-center gap-2 mb-4">
              <Stars rating={product.rating} size={16} />
              <span className="text-sm text-ink-soft" style={{ color: 'var(--ink-soft)' }}>{product.rating} · {product.reviews} avaliações</span>
            </div>
          )}

          <div className="flex items-baseline gap-3 mb-5">
            {product.oldPrice && <span className="text-ink-soft line-through" style={{ color: 'var(--ink-soft)' }}>{formatMT(product.oldPrice)}</span>}
            <span className="font-display text-3xl" style={{ color: product.oldPrice ? 'var(--rose)' : 'var(--ink)' }}>{formatMT(product.price)}</span>
          </div>

          <p className="text-ink-soft leading-relaxed mb-6" style={{ color: 'var(--ink-soft)' }}>{product.desc}</p>

          {product.type === 'suplemento' ? (
            <>
              <div className="mb-6 grid grid-cols-2 gap-3">
                <div className="card p-3">
                  <div className="text-xs text-ink-soft" style={{ color: 'var(--ink-soft)' }}>Porção</div>
                  <div className="text-sm font-medium">{product.servingSize}</div>
                </div>
                <div className="card p-3">
                  <div className="text-xs text-ink-soft" style={{ color: 'var(--ink-soft)' }}>Porções por embalagem</div>
                  <div className="text-sm font-medium">{product.servingsPerContainer}</div>
                </div>
              </div>

              <div className="mb-6">
                <div className="font-medium text-sm mb-2">Informação nutricional (por porção)</div>
                <div className="card overflow-hidden">
                  {(product.nutritionFacts || []).map((n, i) => (
                    <div key={n.name} className="flex items-center justify-between px-4 py-2 text-sm" style={{ borderTop: i === 0 ? 'none' : '1px solid var(--line)' }}>
                      <span className="text-ink-soft" style={{ color: 'var(--ink-soft)' }}>{n.name}</span>
                      <span className="font-medium">{n.amount}{n.dv && n.dv !== '—' ? ` · ${n.dv} VD*` : ''}</span>
                    </div>
                  ))}
                </div>
                <p className="text-[11px] text-ink-soft mt-1.5" style={{ color: 'var(--ink-soft)' }}>*VD: Valor Diário de referência.</p>
              </div>

              <div className="mb-6">
                <div className="font-medium text-sm mb-1.5">Ingredientes</div>
                <p className="text-sm text-ink-soft leading-relaxed" style={{ color: 'var(--ink-soft)' }}>{product.ingredients}</p>
              </div>

              <div className="mb-6">
                <div className="font-medium text-sm mb-1.5">Modo de utilização</div>
                <p className="text-sm text-ink-soft leading-relaxed" style={{ color: 'var(--ink-soft)' }}>{product.usage}</p>
              </div>

              <div className="mb-6 card p-4" style={{ borderColor: 'var(--rose)', background: 'var(--accent-soft)' }}>
                <div className="flex items-center gap-2 font-medium text-sm mb-2">
                  <AlertCircle size={16} style={{ color: 'var(--rose)' }} /> Informações importantes
                </div>
                <div className="space-y-2 text-sm text-ink-soft" style={{ color: 'var(--ink-soft)' }}>
                  <p><span className="font-medium text-ink">Alérgenos: </span>{product.allergens}</p>
                  <p><span className="font-medium text-ink">Advertências: </span>{product.warnings}</p>
                  <p><span className="font-medium text-ink">Conservação: </span>{product.storage}</p>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="mb-6">
                <div className="font-medium text-sm mb-2">Benefícios</div>
                <ul className="space-y-1.5">
                  {(product.benefits || []).map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-ink-soft" style={{ color: 'var(--ink-soft)' }}>
                      <Check size={15} className="mt-0.5 flex-shrink-0" style={{ color: 'var(--primary)' }} /> {b}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-6">
                <div className="font-medium text-sm mb-1.5">Ingredientes</div>
                <p className="text-sm text-ink-soft leading-relaxed" style={{ color: 'var(--ink-soft)' }}>{product.ingredients}</p>
              </div>
            </>
          )}

          <div className="flex items-center gap-2 mb-6">
            <span className="w-2 h-2 rounded-full" style={{ background: product.stock ? 'var(--primary)' : 'var(--rose)' }} />
            <span className="text-sm font-medium">{product.stock ? 'Disponível em stock' : 'Esgotado'}</span>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center border rounded-full" style={{ borderColor: 'var(--line)' }}>
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="p-3" aria-label="Diminuir quantidade"><Minus size={14} /></button>
              <span className="w-8 text-center text-sm font-medium">{qty}</span>
              <button onClick={() => setQty((q) => Math.min(99, q + 1))} className="p-3" aria-label="Aumentar quantidade"><Plus size={14} /></button>
            </div>
            <button aria-label="Adicionar aos favoritos" onClick={() => onToggleFav(baseProduct.id)} className={`heart-btn ${isFav ? 'active' : ''}`} style={{ width: '2.75rem', height: '2.75rem' }}>
              <Heart size={18} />
            </button>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button disabled={!product.stock} onClick={() => onAdd(product.id, qty)} className="btn-secondary justify-center flex-1">
              <ShoppingBag size={16} /> Adicionar ao carrinho
            </button>
            <button
              disabled={!product.stock}
              onClick={() => { onAdd(product.id, qty); goTo('checkout'); }}
              className="btn-primary justify-center flex-1"
            >
              Comprar agora
            </button>
          </div>
          <button
            disabled={!product.stock}
            onClick={() => openWhatsApp(buildProductWhatsAppMessage(product, qty))}
            aria-label={`Encomendar ${product.name} pelo WhatsApp`}
            className="justify-center flex w-full items-center gap-2 mt-3 rounded-full py-3 text-sm font-medium text-white disabled:opacity-50"
            style={{ background: '#25D366' }}
          >
            <Phone size={16} /> Encomendar pelo WhatsApp
          </button>
        </div>
      </div>

      <div className="mb-16">
        <h2 className="font-display text-2xl mb-5">Avaliações</h2>
        <div className="grid md:grid-cols-3 gap-5">
          {REVIEWS.slice(0, 3).map((r) => (
            <div key={r.name} className="card p-5">
              <div className="flex items-center gap-3 mb-2">
                <Avatar initials={r.initials} tone={r.tone} size={38} />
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

      {related.length > 0 && (
        <div>
          <h2 className="font-display text-2xl mb-5">Produtos relacionados</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} onAdd={onAdd} onToggleFav={onToggleFav} isFav={favorites.includes(p.id)} onOpen={onOpen} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
