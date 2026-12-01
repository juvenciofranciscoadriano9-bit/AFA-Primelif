# Análise e correções — AFA PrimeLife MZ

Revisão completa do projeto `loja-afa-primelif`: como funciona, o que estava errado, o que estava certo e o que foi corrigido.
Todos os caminhos abaixo são relativos à pasta do projeto.

---

## 1. Como a loja funciona (visão de engenheiro)

**É um site estático (SPA)**: só frontend, sem servidor nem base de dados. Corre inteiro no navegador do cliente.

```
index.html ─► src/main.jsx ─► src/App.jsx ─► (uma página de cada vez)
                                   │
        estado: página aberta · carrinho · favoritos · filtros · aviso (toast)
```

| Parte | O que faz |
|---|---|
| `index.html` | Casca da página. Carrega fontes e o `main.jsx`. |
| `src/App.jsx` | "Cérebro". Guarda o estado e decide que página mostrar. **Não há router**: troca-se de página com `goTo('products', {...})`. |
| `src/pages/*` | Uma página por ficheiro: início, produtos, detalhe, carrinho, checkout, sucesso, sobre, contacto. |
| `src/components/*` | Peças reutilizáveis: cabeçalho, rodapé, cartão de produto, ilustração SVG (`ProductArt`), estrelas… |
| `src/data/products.js` | **O catálogo** (15 produtos, 6 variantes). Cada produto liga-se a uma foto por uma *chave*. |
| `src/data/productPhotos.js` | Tabela chave → ficheiro `.jpg` em `src/assets/products/`. |
| `src/data/siteData.js` | Categorias, benefícios e testemunhos. |
| `src/config/site.js` | Nome, contactos, moeda, limite de entrega grátis. |
| `src/utils/*` | Preço (`formatMT`), procura de produto/variante, mensagens de WhatsApp, validações. |
| `src/hooks/*` | `useLocalStorage` (carrinho/favoritos sobrevivem ao recarregar), `useDebouncedValue` (pesquisa). |
| `tailwind.config.js` + `src/index.css` | Estilo. Paleta por variáveis CSS (`.app-root`). |
| `scripts/*` | Ferramentas de verificação (`npm run checkup`, `npm run audit:images`). |

**Fluxo de compra**
1. Cliente vê produto → "Adicionar ao carrinho" (guarda `{productId, qty}` no `localStorage`).
2. Carrinho calcula total e mostra "faltam X MT para entrega grátis".
3. Checkout valida nome, telefone moçambicano, cidade, bairro, endereço.
4. A loja **abre o WhatsApp** (`wa.me/258847296059`) com o resumo da encomenda. Não há pagamento online; combina-se tudo na conversa.
5. Página "Pedido preparado".

**Produtos com variantes** (ex.: Creme SADOER → Kojic Acid / Arbutin / Glutathione): no carrinho guarda-se o *id da variante*;
`getProduct()` junta pai + variante para obter preço, foto e nome.

---

## 2. O que estava CERTO (e foi mantido)

- Ideia e arquitetura *data-driven*: produtos, categorias e contactos em ficheiros de dados, não espalhados pelo código.
- Fluxo "encomenda por WhatsApp" bem pensado para o mercado (sem pagamentos online, email não obrigatório).
- Fallback de imagem: se a foto falhar ou não existir, mostra a ilustração SVG (`ProductVisual`).
- Acessibilidade acima da média: *skip link*, `aria-label` nos botões, foco visível, `prefers-reduced-motion`.
- Avisos de saúde nos suplementos, tabela nutricional, alergénios e advertências nas fichas.
- `memo()` nos cartões de produto, debounce na pesquisa, `loading="lazy"` nas imagens.
- Formulários com validação e mensagens de erro ligadas aos campos (`aria-describedby`).
- Scripts de auditoria de fotos (`checkup.mjs`, `audit-product-images.mjs`).

---

## 3. O que estava ERRADO e como ficou

### 3.1 Erros visíveis para o cliente

| # | Problema | Onde | Solução |
|---|---|---|---|
| 1 | O site mostrava **"undefined"** no Hero, rodapé e "Sobre nós": o código usava `SITE.companyName`, `SITE.taglineEN` e `SITE.country`, que não existiam. | `src/config/site.js` | Campos criados. **Valores assumidos** (`AFA PrimeLife MZ`, `Health, Beauty & Wellness`, `Moçambique`) — confirme/ajuste. |
| 2 | **Telefone rejeitado**: a regex não aceitava espaços, por isso `84 123 4567` — o exemplo do próprio erro — dava "número inválido". | `config/validation.js`, `utils/validators.js` | `normalizePhone()` tira espaços/hífenes antes de testar; aceita `+258`, `258` ou só 9 dígitos (82–87). |
| 3 | **WhatsApp bloqueado**: abria dentro de um `setTimeout`; telemóveis e Safari bloqueiam janelas abertas assim. A loja esvaziava o carrinho e dizia "Pedido recebido" mesmo sem a mensagem ter saído. | `pages/CheckoutPage.jsx`, `SuccessPage.jsx` | Abre diretamente no clique. Página de sucesso diz a verdade ("envie a mensagem") e tem botão **"O WhatsApp não abriu? Abrir novamente"**. |
| 4 | **Formulário de contacto e newsletter fingiam**: mostravam "Mensagem recebida" / "Email registado", mas só escreviam na consola do navegador. Ninguém recebia nada. | `ContactPage.jsx`, `Newsletter.jsx` | Contacto envia por **WhatsApp**; newsletter abre o **email** do cliente já preenchido. Quando houver backend, trocar pelo `TODO` marcado. |
| 5 | **Produtos mal classificados**: `p22` (segmento `"cuidados com a pele"`) não aparecia em "Beleza"; `s16`, `s17` e `p26` usavam categorias que não existem (`omega3`, `probioticos`, `body`) → sem nome de categoria no cartão e fora dos filtros. Tons/ilustrações inválidos (`green`, `blue`, `white-blue`, `tube`, `250ml`). | `src/data/products.js` | Corrigidos para `beleza`/`bem-estar`/`corporais`, tons e ilustrações válidos. Agora Beleza (7) + Saúde (8) = 15 produtos. |
| 6 | **Variantes**: carrinho e avisos mostravam só "Kojic Acid"; ao abrir uma variante pelo carrinho o título saía "Arbutin – Arbutin"; ao ir para um produto relacionado ficavam a quantidade e a variante anteriores. | `utils/products.js`, `ProductDetailPage.jsx`, `App.jsx` | `fullName` nas variantes, página de detalhe refeita sobre "produto pai + variante" e `key` por produto. |
| 7 | **Filtros e pesquisa "presos"**: a pesquisa continuava ativa ao voltar a "Todos os produtos"; os filtros locais e os do menu ficavam dessincronizados. A pesquisa só aceitava o nome exato, com acentos. | `App.jsx`, `ProductsPage.jsx` | A página nasce de novo (`key`) a cada navegação. Pesquisa sem acentos, plurais e prefixos, também por categoria e variantes (`locao` → *Loções*). |
| 8 | Botão **coração** do cabeçalho não mostrava favoritos (só ia para "Produtos"); no telemóvel nem aparecia. | `Header.jsx`, `ProductsPage.jsx` | Abre a lista **"Só favoritos"**; entrada "Favoritos" no menu móvel. |
| 9 | Secção **"Mais vendidos" vazia** (nenhum produto tem a etiqueta); **categorias sem produtos** (Séruns, Óleos, Kits, Proteínas…) levavam a "Nenhum produto"; produtos novos mostravam **"5 estrelas (0)"**. | `HomePage.jsx`, `siteData.js`, `ProductCard.jsx` | Secção e categorias vazias escondem-se sozinhas (reaparecem quando houver produtos/etiqueta). Estrelas só com avaliações. |
| 10 | No menu, "Início", "Beleza", "Saúde" e "Todos os produtos" ficavam **sublinhados ao mesmo tempo**. | `Header.jsx` | Só o item realmente ativo. |
| 11 | `hover:bg-cream-soft`, `hover:text-ink`… **não funcionavam**: eram classes escritas à mão que o Tailwind não conhece. | `tailwind.config.js`, `index.css` | Cores passam para o Tailwind (apontam para as mesmas variáveis CSS). |

### 3.2 Erros "escondidos" (robustez)

| # | Problema | Solução |
|---|---|---|
| 12 | `useLocalStorage` do App usava o valor da renderização anterior: duas alterações seguidas podiam perder uma. | Usa o hook correto `src/hooks/useLocalStorage.js` (`useState` funcional). |
| 13 | `localStorage` corrompido/antigo podia **rebentar** a loja. | Validação à leitura; começa vazio se for inválido. |
| 14 | Produto retirado do catálogo continuava a contar no número do carrinho mas não aparecia na lista. | Itens inexistentes são ignorados. |
| 15 | Quantidade no carrinho sem limite ao somar. | Máximo 99. |

### 3.3 Estrutura e manutenção

| # | Problema | Solução |
|---|---|---|
| 16 | `App.jsx` com **1801 linhas / 382 KB** (uma linha de Base64 de 290 KB) — difícil de ler e lento no VS Code. | Dividido em 8 páginas + 10 componentes. `App.jsx` ficou com **~230 linhas / 9,5 KB**. Logótipos agora são `logo-sm.png` / `logo-lg.png`. |
| 17 | Código **duplicado**: `useLocalStorage`, `formatMT`, `getProduct`, `buildWhatsAppUrl`, validações existiam no `App.jsx` *e* em `utils/` e `hooks/` (estes ficheiros nunca eram usados). | Uma só versão de cada. |
| 18 | `src/data/categories.js` usava `CATEGORY_PHOTOS` sem importar (**ReferenceError** se alguém o usasse); `categoryPhotos.js` importava 10 imagens, só existem 4. Duas listas de categorias com ids diferentes. | `categories.js` removido; `categoryPhotos.js` corrigido para as 4 imagens reais (fica pronto, **ainda sem uso**). |
| 19 | Fontes carregadas com `@import` dentro de um `<style>` no corpo da página. Estilos globais dentro de um componente. | Fontes em `index.html` (`preconnect`); estilos em `src/index.css`. |
| 20 | `index.html` sem descrição, favicon, `theme-color`. | Adicionados (importante, já tem verificação Google/Bing). |
| 21 | **Imagens pesadas**: produtos até 1,2 MB cada (≈5,7 MB no total) — caro para dados móveis. | 6 imagens > 300 KB reduzidas (máx. 1000 px, qualidade 82): total **0,8 MB**. Aparência igual. |
| 22 | Ficheiros que não pertencem ao site: `public/loja-afa-primelif - Atalho.lnk` (**seria publicado** em `/`, com caminho do seu PC), `src/assets/categories/Notificacao_Alua_2026.docx`, `README-old.md`. | Removidos. `.gitignore` agora ignora `.lnk`, `.env`, logs. |
| 23 | Mensagens dos scripts com caracteres estragados (`N?o`, `declara??o`); `checkup` não estava no `package.json`. | Corrigido; `npm run checkup` existe e agora valida também **categorias, segmentos, tons e ilustrações** (o erro nº 5 teria sido apanhado). |
| 24 | README desatualizado (descrevia o sistema Base64 antigo). | Reescrito. |
| 25 | Imagem `vitamina-saude .jpg` com **espaço no nome**. | `vitaminas-saude.jpg`. |

---

## 4. NÃO alterei — decisões suas

1. **Avaliações e testemunhos** (`siteData.js` → `REVIEWS`, e `rating`/`reviews` em cada produto): nomes como "Ana Machava" e contagens como "98 avaliações". Se não forem de clientes reais, é publicidade enganosa e pode prejudicar a loja. Recomendo **só mostrar avaliações reais**. Os mesmos 3 testemunhos aparecem em *todos* os produtos (ex.: "creme de noite" no Ómega-3).
2. **Preço do `p22`** (Kórmesic Acne): **45 MT**, quando o resto vai de 210 a 1350 MT — pode ser erro de digitação (450?).
3. **Foto repetida**: *Perfect Wave* (`1788778147520.jpg`) e *Styx Vitamina E* são **a mesma imagem**; o Perfect Wave mostra a garrafa Styx.
4. **Produto duplicado**: `p18` "Loção … Rich Nourishing" (400 MT) e a variante `p25` "Royal Parya Rich Nourishing" (350 MT) são o mesmo produto com preços diferentes.
5. **Fotos registadas e sem produto**: `seaSaltBakingSoda`, `sadoerPrincipal`; e 4 banners de categoria (`assets/categories`) prontos mas não usados no site.
6. **Publicação (GitHub Pages)**: `package.json` tem `homepage: .../AFA-Primelif` mas `vite.config.js` usa `base: '/'`. Com domínio próprio está certo; **no endereço `github.io/AFA-Primelif` as imagens/estilos dariam 404** (usar `base: '/AFA-Primelif/'`). Se usa domínio próprio, falta um ficheiro `public/CNAME` para não perder o domínio em cada `npm run deploy`.
7. **Textos comerciais**: banner "Até 20% de desconto" (nenhum produto tem `oldPrice`) e frases como "dados protegidos e encriptados" / "compra segura" — não há pagamento nem dados guardados; considere linguagem mais simples e verdadeira.
8. **Chaves `nala_cart` / `nala_favorites`**: herança de outro projeto. Mantidas de propósito para não apagar carrinhos dos clientes.
9. Pedidos, contactos e subscrições só existem no WhatsApp/e-mail. **Não há registo central** (sem backend não há lista de encomendas).

---

## 5. Como verifiquei (e limites)

- Sem acesso à rede neste ambiente **não consegui `npm install`** nem compilar com o Vite/Tailwind reais.
  Compilei com o esbuild (mesmo motor do Vite), verifiquei nomes/imports com o TypeScript em modo `checkJs` e **testei no Chromium** com 30 verificações automáticas: variantes, carrinho, checkout e abertura do WhatsApp, telefone, pesquisa, filtros, favoritos, contacto, `localStorage` corrompido, imagens e consola sem erros — todas passaram.
- **Falta-lhe** correr `npm install` e `npm run dev` e ver o aspeto visual (o Tailwind real só corre aí). A mudança de estilos foi pequena e mecânica, mas confirme.

## 6. Ordem sugerida para rever no VS Code

1. `src/config/site.js` e `src/data/products.js` (dados)
2. `src/utils/*` e `src/hooks/*` (lógica)
3. `src/App.jsx` (estado e navegação)
4. `src/pages/CheckoutPage.jsx`, `ProductDetailPage.jsx`, `ProductsPage.jsx` (onde houve mais mudanças)
5. `src/index.css`, `tailwind.config.js`, `index.html`

Dica: para ver as diferenças linha a linha, extraia o seu ZIP original noutra pasta e use, no VS Code, *clique direito num ficheiro → "Select for Compare"* e depois *"Compare with Selected"* no ficheiro correspondente.
