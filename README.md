# AFA PrimeLife MZ — Loja Online

Loja em **React 18 + Vite + Tailwind CSS**. Não tem servidor nem base de dados: o cliente escolhe produtos,
preenche os dados e a encomenda é enviada **pelo WhatsApp** da loja (sem pagamento online).
Carrinho e favoritos ficam guardados no telemóvel do cliente (`localStorage`).

> Leia `ANALISE_E_CORRECOES.md` para ver o que foi analisado e corrigido, parte por parte.

## Executar
```bash
npm install
npm run dev        # desenvolvimento  → http://localhost:5173
npm run build      # versão final     → pasta dist/
npm run checkup    # verifica produtos, fotos, categorias, segmentos e tons
npm run deploy     # publica a pasta dist no GitHub Pages (gh-pages)
```

## Estrutura
```
src/
├── main.jsx                  entrada React
├── App.jsx                   "cérebro": estado (página, carrinho, favoritos) e escolha da página
├── index.css                 Tailwind + estilos globais + paleta (variáveis CSS em .app-root)
├── pages/                    uma página por ficheiro
│   ├── HomePage.jsx  ProductsPage.jsx  ProductDetailPage.jsx
│   ├── CartPage.jsx  CheckoutPage.jsx  SuccessPage.jsx
│   └── AboutPage.jsx ContactPage.jsx
├── components/               peças reutilizáveis
│   ├── Header  Footer  TrustBar  Toast  WhatsAppFloatingButton
│   ├── ProductCard (+ ProductVisual)  ProductArt (ilustração SVG)  Stars  Avatar  Newsletter
│   └── admin/ProductImageManager.jsx   ferramenta auxiliar (não está ligada ao site)
├── hooks/                    useLocalStorage, useDebouncedValue
├── utils/                    products.js (preço, procurar produto/variante) · whatsapp.js · validators.js
├── config/                   site.js (nome, contactos, moeda, entrega) · validation.js (segmentos, tons, regex)
├── data/                     products.js · productPhotos.js · siteData.js (categorias, benefícios, testemunhos)
└── assets/                   logo-sm.png, logo-lg.png, products/*.jpg, categories/*.jpg
```

## Onde editar
| Quero mudar…                                  | Ficheiro                         |
|-----------------------------------------------|----------------------------------|
| Nome da loja, telefone, WhatsApp, e-mail, entrega grátis | `src/config/site.js`  |
| Preço, descrição, categoria, stock de um produto | `src/data/products.js`        |
| Adicionar uma fotografia                      | colocar o `.jpg` em `src/assets/products/` e registar em `src/data/productPhotos.js` |
| Categorias, benefícios, testemunhos           | `src/data/siteData.js`           |
| Cores da loja                                 | variáveis em `src/index.css` (`.app-root`) |

### Adicionar um produto (resumo)
1. Foto → `src/assets/products/minha-foto.jpg` (máx. ~1000 px de altura, < 150 KB) e uma linha em `productPhotos.js`.
2. Novo objeto em `products.js` (copie um existente). `category` tem de ser um `id` de `siteData.js`;
   `segment` = `'beleza'` ou `'saude'` (o da categoria); `tone` = olive/ochre/rose/ink; `variant` = jar/dropper/pump/bottle/kit.
3. `npm run checkup` — diz-lhe se alguma coisa ficou mal ligada.

## Fluxo de compra
Produto → carrinho → checkout (valida nome, telefone MZ, cidade, bairro, endereço) → **abre o WhatsApp com o resumo**
→ página "Pedido preparado" (com botão "Abrir novamente" se o WhatsApp não abrir).
