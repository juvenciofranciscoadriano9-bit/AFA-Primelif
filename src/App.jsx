import { useState, useEffect, useMemo } from 'react';

import { PRODUCTS } from './data/products.js';
import { useLocalStorage } from './hooks/useLocalStorage.js';
import { getProduct, getDisplayName } from './utils/products.js';

import { TrustBar } from './components/TrustBar.jsx';
import { Header } from './components/Header.jsx';
import { Footer } from './components/Footer.jsx';
import { Toast } from './components/Toast.jsx';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton.jsx';

import { HomePage } from './pages/HomePage.jsx';
import { ProductsPage } from './pages/ProductsPage.jsx';
import { ProductDetailPage } from './pages/ProductDetailPage.jsx';
import { CartPage } from './pages/CartPage.jsx';
import { CheckoutPage } from './pages/CheckoutPage.jsx';
import { SuccessPage } from './pages/SuccessPage.jsx';
import { AboutPage } from './pages/AboutPage.jsx';
import { ContactPage } from './pages/ContactPage.jsx';

/* =============================================================================
   App.jsx — "cérebro" da loja: guarda o estado (página aberta, carrinho, favoritos…)
   e decide que página mostrar. O desenho de cada parte está em:
     src/components/  → peças reutilizáveis (cabeçalho, rodapé, cartão de produto…)
     src/pages/       → uma página por ficheiro (início, produtos, carrinho…)
     src/utils/       → funções (preços, WhatsApp, validações)
     src/data/        → produtos, categorias, fotografias
     src/config/      → dados da loja (nome, contactos, moeda)
   ============================================================================= */

/* Os nomes das chaves ficaram "nala_*" (herança do projeto-modelo). Mantêm-se para não
   apagar os carrinhos/favoritos que os clientes já têm guardados no telemóvel. */
const CART_KEY = 'nala_cart';
const FAVORITES_KEY = 'nala_favorites';

/* Se o localStorage tiver lixo/formato antigo, começa vazio em vez de rebentar a loja. */
const isValidCart = (v) =>
  Array.isArray(v) && v.every((i) => i && typeof i.productId === 'string' && Number.isFinite(i.qty) && i.qty > 0);
const isValidFavorites = (v) => Array.isArray(v) && v.every((id) => typeof id === 'string');

const INITIAL_PRODUCTS_VIEW = { key: 0, category: 'all', segment: 'all', search: '', favorites: false };

export default function App() {
  const [page, setPage] = useState('home');
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [storedCart, setCart] = useLocalStorage(CART_KEY, [], isValidCart);
  const [storedFavorites, setFavorites] = useLocalStorage(FAVORITES_KEY, [], isValidFavorites);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  /* Filtros com que a página "Produtos" deve abrir. `key` muda a cada navegação para lá,
     o que faz a página nascer de novo (sem filtros "presos" da visita anterior). */
  const [productsView, setProductsView] = useState(INITIAL_PRODUCTS_VIEW);
  const [toast, setToast] = useState(null); /* { message, type: 'success'|'error' } */
  const [order, setOrder] = useState({ number: null, message: '' });
  const [scrollTarget, setScrollTarget] = useState(null);

  /* Itens do carrinho/favoritos cujo produto já não existe no catálogo são ignorados
     (antes contavam no número do carrinho mas não apareciam na lista). */
  const cart = useMemo(() => storedCart.filter((item) => getProduct(item.productId)), [storedCart]);
  const favorites = useMemo(
    () => storedFavorites.filter((id) => PRODUCTS.some((p) => p.id === id)),
    [storedFavorites]
  );

  const cartTotal = useMemo(
    () => cart.reduce((sum, item) => sum + getProduct(item.productId).price * item.qty, 0),
    [cart]
  );
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  useEffect(() => {
    if (scrollTarget) {
      document.getElementById(scrollTarget)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setScrollTarget(null);
    }
  }, [page, scrollTarget]);

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(null), 2500);
    return () => clearTimeout(t);
  }, [toast]);

  /* Navegação. opts: { productId, category, segment, search, favorites, scroll } */
  function goTo(nextPage, opts = {}) {
    setPage(nextPage);
    setMobileMenuOpen(false);
    setSearchOpen(false);
    if (opts.productId) setSelectedProductId(opts.productId);
    if (nextPage === 'products') {
      setProductsView((v) => ({
        key: v.key + 1,
        category: opts.category || 'all',
        segment: opts.segment || 'all',
        search: opts.search || '',
        favorites: Boolean(opts.favorites),
      }));
    }
    if (opts.scroll) setScrollTarget(opts.scroll);
    else window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function onOpen(productId) {
    goTo('product-detail', { productId });
  }

  function onAdd(productId, qty = 1) {
    const product = getProduct(productId);
    if (!product || !product.stock) {
      setToast({ message: 'Produto esgotado — não foi possível adicionar ao carrinho', type: 'error' });
      return;
    }
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === productId);
      if (existing) {
        return prev.map((i) => (i.productId === productId ? { ...i, qty: Math.min(99, i.qty + qty) } : i));
      }
      return [...prev, { productId, qty }];
    });
    setToast({ message: `${getDisplayName(product)} adicionado ao carrinho`, type: 'success' });
  }

  function removeFromCart(productId) {
    setCart((prev) => prev.filter((i) => i.productId !== productId));
  }

  function updateQty(productId, qty) {
    if (qty < 1) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) => prev.map((i) => (i.productId === productId ? { ...i, qty: Math.min(99, qty) } : i)));
  }

  function onToggleFav(productId) {
    setFavorites((prev) => (prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]));
  }

  function onSearchSubmit() {
    goTo('products', { search: searchValue.trim() });
  }

  /* Chamado pelo checkout depois de o WhatsApp ter sido aberto com o resumo do pedido. */
  function onConfirmOrder(form, whatsappMessage) {
    const number = `AFA-${Math.floor(100000 + Math.random() * 900000)}`;
    /* Estrutura preparada para uma futura integração com backend/API:
       quando existir, substituir o console.info por await api.post('/orders', orderPayload). */
    const orderPayload = {
      orderNumber: number,
      status: 'PENDENTE',
      createdAt: new Date().toISOString(),
      customer: { fullName: form.fullName, phone: form.phone },
      delivery: {
        city: form.city,
        neighborhood: form.neighborhood,
        address: form.address,
        reference: form.reference || '',
        notes: form.notes || '',
      },
      items: cart.map((item) => {
        const p = getProduct(item.productId);
        return { productId: item.productId, name: getDisplayName(p), price: p.price, qty: item.qty, subtotal: p.price * item.qty };
      }),
      total: cartTotal,
      paymentStatus: 'AGUARDA_CONFIRMAÇÃO',
      paymentMethod: 'whatsapp',
    };
    console.info('[AFA PrimeLife] Encomenda criada (sem backend):', orderPayload);
    setOrder({ number, message: whatsappMessage });
    setCart([]);
    goTo('success');
  }

  const sharedProductProps = { onAdd, onToggleFav, favorites, onOpen };

  return (
    <div className="app-root min-h-screen flex flex-col">
      <a href="#conteudo-principal" className="skip-link">Saltar para o conteúdo</a>
      <TrustBar />
      <Header
        goTo={goTo}
        cartCount={cartCount}
        favCount={favorites.length}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        searchOpen={searchOpen}
        setSearchOpen={setSearchOpen}
        searchValue={searchValue}
        setSearchValue={setSearchValue}
        onSearchSubmit={onSearchSubmit}
        currentPage={page}
        currentSegment={productsView.segment}
      />

      <main id="conteudo-principal" className="flex-1">
        {page === 'home' && <HomePage goTo={goTo} {...sharedProductProps} />}
        {page === 'products' && (
          <ProductsPage
            key={productsView.key}
            goTo={goTo}
            initialCategory={productsView.category}
            initialSegment={productsView.segment}
            initialSearch={productsView.search}
            initialFavorites={productsView.favorites}
            {...sharedProductProps}
          />
        )}
        {page === 'product-detail' && (
          <ProductDetailPage key={selectedProductId} productId={selectedProductId} goTo={goTo} {...sharedProductProps} />
        )}
        {page === 'cart' && (
          <CartPage cart={cart} goTo={goTo} updateQty={updateQty} removeFromCart={removeFromCart} cartTotal={cartTotal} />
        )}
        {page === 'checkout' && (
          <CheckoutPage cart={cart} cartTotal={cartTotal} goTo={goTo} onConfirmOrder={onConfirmOrder} />
        )}
        {page === 'success' && <SuccessPage orderNumber={order.number} whatsappMessage={order.message} goTo={goTo} />}
        {page === 'about' && <AboutPage goTo={goTo} />}
        {page === 'contact' && <ContactPage />}
      </main>

      <Footer goTo={goTo} />
      <Toast message={toast} />
      <WhatsAppFloatingButton />
    </div>
  );
}
