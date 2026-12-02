/* PRODUTOS — conteúdo preservado do projeto original.
   REGRAS (o script `npm run checkup` verifica-as):
   · category  → tem de ser um id de CATEGORIES em src/data/siteData.js
   · segment   → 'beleza' ou 'saude' (tem de ser o segmento da categoria)
   · tone      → olive | ochre | rose | ink      · variant → jar | dropper | pump | bottle | kit
   · photo     → chave registada em src/data/productPhotos.js
   · variants  → opcional; cada variante pode ter `fullName` (nome completo usado no carrinho/WhatsApp) */

export const PRODUCTS = [

  /* =====================================================
     CREME SADOER — 1 PRODUTO / 3 VARIANTES
     ===================================================== */
  {
    id: 'p13',
    name: 'Creme SADOER',
    category: 'corporais',
    type: 'cosmetico',
    segment: 'beleza',

    /* Variante apresentada inicialmente */
    variant: 'pump',
    tone: 'rose',
    photo: 'kojicAcidSadoer',

    price: 500,
    oldPrice: null,
    rating: 4.5,
    reviews: 33,
    tag: 'Novo',

    desc:
      'Creme corporal SADOER disponível em três variantes: Kojic Acid, Arbutin e Glutathione.',

    benefits: [
      'Hidratação prolongada',
      'Ajuda a uniformizar visualmente o aspeto da pele',
      'Textura leve e absorção rápida'
    ],

    ingredients:
      'Consultar a composição específica da variante selecionada.',

    stock: true,

    /* =================================================
       VARIANTES DO MESMO PRODUTO
       ================================================= */
    variants: [

      {
        id: 'p13-kojic-acid',
        fullName: 'Creme SADOER Kojic Acid',
        name: 'Kojic Acid',
        label: 'Rosa',
        tone: 'rose',
        variant: 'pump',
        photo: 'kojicAcidSadoer',
        price: 500,
        stock: true,

        desc:
          'Loção corporal com niacinamida e ácido kójico, de sistema de hidratação prolongada para uma pele com aspeto uniforme e luminoso.',

        benefits: [
          'Hidratação prolongada com bloqueio de humidade',
          'Textura leve, absorção rápida',
          'Uniformiza visualmente o aspeto da pele'
        ],

        ingredients:
          'Água, Niacinamida (Vitamina B3), Ácido Kójico, Glicerina, Emolientes.'
      },

      {
        id: 'p13-arbutin',
        fullName: 'Creme SADOER Arbutin',
        name: 'Arbutin',
        label: 'Amarelo',
        tone: 'ochre',
        variant: 'pump',
        photo: 'arbutinSadoer',
        price: 500,
        stock: true,

        desc:
          'Loção corporal com extrato de citrinos e arbutina, para uma hidratação intensa e textura da pele mais refinada.',

        benefits: [
          'Hidratação profunda de longa duração',
          'Textura da pele mais uniforme e refinada',
          'Fragrância cítrica duradoura'
        ],

        ingredients:
          'Água, Vitamina C, Arbutina, Extrato de Citrinos, Glicerina.'
      },

      {
        id: 'p13-glutathione',
        fullName: 'Creme SADOER Glutathione',
        name: 'Glutathione',
        label: 'Roxo',
        tone: 'ink',
        variant: 'pump',
        photo: 'glutathioneSadoer',
        price: 500,
        stock: true,

        desc:
          'Loção corporal antioxidante com glutationa e ácido hialurónico, para hidratação e revitalização do tom da pele.',

        benefits: [
          'Ação antioxidante dupla',
          'Hidratação e retenção de água na pele',
          'Revitaliza o aspeto do tom da pele'
        ],

        ingredients:
          'Água, Glutationa, Vitamina E, Ácido Hialurónico.'
      }

    ]
  },


  /* =====================================================
     Cuidados Corporais — outros produtos
     ===================================================== */

  {
    id: 'p16',
    name: 'Loção Corporal Leite de Cabra',
    category: 'corporais',
    type: 'cosmetico',
    segment: 'beleza',
    variant: 'pump',
    tone: 'ochre',
    photo: 'goatMilkKormesic',
    price: 350,
    oldPrice: null,
    rating: 4.6,
    reviews: 29,
    tag: null,

    desc:
      'Loção corporal nutritiva à base de leite de cabra, indicada para peles secas que precisam de hidratação intensa.',

    benefits: [
      'Nutrição intensa para pele seca',
      'Suaviza e acalma a pele',
      'Absorção rápida sem sensação pegajosa'
    ],

    ingredients:
      'Água, Leite de Cabra, Glicerina, Manteiga de Karité, Emolientes.',

    stock: true
  },

  {
    id: 'p18',
    name: 'Loção Corporal Nutritiva Rich Nourishing',
    category: 'corporais',
    type: 'cosmetico',
    segment: 'beleza',
    variant: 'pump',
    tone: 'ink',
    photo: 'royalParya',
    price: 400,
    oldPrice: null,
    rating: 4.4,
    reviews: 26,
    tag: null,

    desc:
      'Loção corporal de cuidado intensivo com hidratação de 48 horas, para uma pele macia ao longo do dia.',

    benefits: [
      'Hidratação intensiva até 48h',
      'Textura leve e não oleosa',
      'Uso diário para todo o corpo'
    ],

    ingredients:
      'Água, Glicerina, Emolientes, Agentes Hidratantes.',

    stock: true
  },

  /* Higiene Oral */
  {
  id: 'p19',
  name: 'Creme Dental Própolis & Menta',
  category: 'oral',
  type: 'cosmetico',
  segment: 'beleza',
  variant: 'pump',
  tone: 'ochre',
  photo: 'propolisMintSadoer',
  price: 210,
  oldPrice: null,
  rating: 5.0,
  reviews: 8,
  tag: null,

  desc: 'Creme dental multi-efeito com própolis e menta, para uma limpeza profunda e sensação de frescura duradoura.',

  benefits: [
    'Limpeza profunda multi-efeito',
    'Ajuda a remover manchas superficiais',
    'Sensação de frescura duradoura'
  ],

  ingredients: 'Água, Sílica, Extrato de Própolis, Mentol, Fluoreto de Sódio.',

  stock: true
},

{
  id: 'p20',
  name: 'Creme Dental Gengibre & Hortelã',
  category: 'oral',
  type: 'cosmetico',
  segment: 'beleza',
  variant: 'pump',
  tone: 'olive',
  photo: 'gingerSpearmintSadoer',
  price: 210,
  oldPrice: null,
  rating: 4.6,
  reviews: 6,
  tag: null,

  desc: 'Creme dental com extrato de gengibre, indicado para uma limpeza suave e sensação de conforto oral.',

  benefits: [
    'Limpeza suave do dia a dia',
    'Aroma refrescante de gengibre e hortelã',
    'Textura agradável'
  ],

  ingredients: 'Água, Sílica, Extrato de Gengibre, Óleo de Hortelã-pimenta, Fluoreto de Sódio.',

  stock: true
},

     
  { 
    id: "p22", 
    name: "Kórmesic Acne 2.5% Benzoyl Peroxide Cream", 
    category: "cremes", 
    photo: "acneBenzoylKormesic",
    type: "creme facial", 
    segment: "beleza", 
    variant: "pump", 
    tone: "olive", 
    price: 150, 
    oldPrice: null, 
    rating: 4.6, 
    reviews: 32, 
    tag: "Ação Antibacteriana",
    desc: "Creme de tratamento localizado de alta eficácia com Peróxido de Benzoíla a 2.5%, ideal para combater bactérias causadoras da acne, desobstruir poros e reduzir inflamações sem agredir severamente a barreira cutânea.",
    servingSize: "1 aplicação tópica", 
    servingsPerContainer: null,
    nutritionFacts: [],
    ingredients: "Benzoyl Peroxide 2.5%, Aqua (Water), Glycerin, Centella Asiatica Extract, Cetearyl Alcohol, Mineral Oil, Carbomer, Dimethicone, Phenoxyethanol, Methylparaben, Sodium Hydroxide.",
    allergens: "Livre de fragrâncias artificiais fortes. Pode causar irritação ou vermelhidão em peles extremamente sensíveis.",
    usage: "Após limpar a pele minuciosamente, aplique uma fina camada diretamente sobre as áreas afetadas de 1 a 3 vezes ao dia. Recomenda-se iniciar com 1 aplicação diária e aumentar gradualmente.",
    warnings: "Apenas para uso externo. Evite contato com os olhos, boca e mucosas. O Peróxido de Benzoíla pode manchar e descolorir tecidos (roupas e toalhas). Use protetor solar durante o dia.",
    storage: "Conservar em local fresco, seco e ao abrigo da luz solar direta. Mantenha a bisnaga firmemente fechada após o uso.", 
    stock: true 
  },

  /* Suplementos LineOne */
  { id: 's7', name: 'Quercetina, Zinco & Sabugueiro', category: 'bem-estar', type: 'suplemento', segment: 'saude', variant: 'bottle', tone: 'rose', photo: 'quercetinZincElderberryDrLexMoss', price: 1500, oldPrice: null, rating: 4.6, reviews: 12, tag: 'Novo',
    desc: 'Complexo com quercetina, zinco e extrato de sabugueiro, para apoiar o funcionamento normal do sistema imunitário. Frasco com 60 cápsulas.',
    benefits: ['Fortalece a imunidade', 'Protege as vias respiratórias', 'Combate os radicais livres'],
    servingSize: '1 cápsula', servingsPerContainer: 60,
    nutritionFacts: [
      { name: 'Quercetina', amount: '250 mg', dv: '—' },
      { name: 'Zinco', amount: '10 mg', dv: '91%' },
      { name: 'Extrato de Sabugueiro', amount: '100 mg', dv: '—' },
    ],
    ingredients: 'Quercetina, óxido de zinco, extrato de sabugueiro (Sambucus nigra), celulose vegetal (cápsula).',
    allergens: 'Sem glúten, sem lactose, sem soja.',
    usage: 'Tomar 1 cápsula por dia, com água, com uma refeição.',
    warnings: 'Não exceder a dose diária recomendada. Manter fora do alcance de crianças. Não recomendado para grávidas ou lactantes sem orientação de um profissional de saúde.',
    storage: 'Conservar em local fresco e seco, ao abrigo da luz.', stock: true },
  { id: 's8', name: 'Spirulina & Chlorella', category: 'bem-estar', type: 'suplemento', segment: 'saude', variant: 'bottle', tone: 'olive', photo: 'spirulinaChlorellaVitalVibe', price: 1500, oldPrice: null, rating: 4.5, reviews: 9, tag: null,
    desc: 'Suplemento de microalgas spirulina e chlorella, uma fonte concentrada de nutrientes vegetais. Frasco com 60 cápsulas.',
    benefits: ['Desintoxica o organismo', 'Aumenta a energia', 'Reforça a imunidade'],
    servingSize: '4 cápsulas', servingsPerContainer: 15,
    nutritionFacts: [
      { name: 'Spirulina', amount: '1000 mg', dv: '—' },
      { name: 'Chlorella', amount: '1000 mg', dv: '—' },
    ],
    ingredients: 'Pó de spirulina (Arthrospira platensis), pó de chlorella (Chlorella vulgaris), agente de compactação.',
    allergens: 'Sem glúten, sem lactose. Pode conter vestígios de crustáceos (processado na mesma linha que produtos do mar).',
    usage: 'Tomar 4 cápsulas por dia, com água, preferencialmente antes das refeições.',
    warnings: 'Não exceder a dose diária recomendada. Manter fora do alcance de crianças. Consulte um profissional de saúde se tiver doença autoimune ou hipertiroidismo.',
    storage: 'Conservar em local fresco e seco, ao abrigo da luz.', stock: true },
  { id: 's9', name: 'Cálcio, Magnésio & Zinco', category: 'vitaminas', type: 'suplemento', segment: 'saude', variant: 'bottle', tone: 'ink', photo: 'calciumMagnesiumZincNewLeaf', price: 1500, oldPrice: null, rating: 4.7, reviews: 15, tag: null,
    desc: 'Complexo mineral que associa cálcio, magnésio e zinco, nutrientes que contribuem para a saúde óssea e muscular normal. Frasco com 60 cápsulas.',
    benefits: ['Fortalece ossos e dentes', 'Melhora a função muscular', 'Apoia a imunidade'],
    servingSize: '2 cápsulas', servingsPerContainer: 30,
    nutritionFacts: [
      { name: 'Cálcio', amount: '400 mg', dv: '31%' },
      { name: 'Magnésio', amount: '200 mg', dv: '53%' },
      { name: 'Zinco', amount: '10 mg', dv: '91%' },
    ],
    ingredients: 'Carbonato de cálcio, óxido de magnésio, óxido de zinco, agente de compactação.',
    allergens: 'Sem glúten, sem lactose.',
    usage: 'Tomar 2 cápsulas por dia, com água, com as refeições.',
    warnings: 'Não exceder a dose diária recomendada. Manter fora do alcance de crianças. Consulte um profissional de saúde se estiver a tomar outra medicação.',
    storage: 'Conservar em local fresco e seco, abaixo de 25°C.', stock: true },
  { id: 's13', name: 'Vitamina C Lipossomal', category: 'vitaminas', type: 'suplemento', segment: 'saude', variant: 'bottle', tone: 'ochre', photo: 'lineOneVitaminC', price: 1500, oldPrice: null, rating: 4.9, reviews: 17, tag: 'Novo',
    desc: 'Vitamina C em formato lipossomal, tecnologia associada a uma melhor absorção comparativamente à vitamina C convencional. Frasco com 60 cápsulas.',
    benefits: ['Reforça a imunidade', 'Combate os radicais livres', 'Cuida da pele'],
    servingSize: '2 cápsulas', servingsPerContainer: 30,
    nutritionFacts: [{ name: 'Vitamina C lipossomal', amount: '1000 mg', dv: '1111%' }],
    ingredients: 'Ácido ascórbico, fosfolípidos de girassol (lipossoma), celulose vegetal (cápsula).',
    allergens: 'Sem glúten, sem lactose. Contém derivados de girassol.',
    usage: 'Tomar 2 cápsulas por dia, com água.',
    warnings: 'Não exceder a dose diária recomendada. Manter fora do alcance de crianças. Doses elevadas de vitamina C podem causar desconforto digestivo em algumas pessoas.',
    storage: 'Conservar em local fresco e seco, ao abrigo da luz.', stock: true },
  { id: 's14', name: 'Multivitamínico para Mulher', category: 'vitaminas', type: 'suplemento', segment: 'saude', variant: 'bottle', tone: 'olive', photo: 'multivitaminWomenLineOne', price: 1500, oldPrice: null, rating: 4.7, reviews: 20, tag: null,
    desc: 'Multivitamínico formulado com vitaminas e minerais relevantes para as necessidades nutricionais diárias da mulher. Frasco com 60 comprimidos.',
    benefits: ['Energia e vitalidade', 'Saúde óssea', 'Beleza da pele e do cabelo'],
    servingSize: '1 comprimido', servingsPerContainer: 60,
    nutritionFacts: [
      { name: 'Ferro', amount: '14 mg', dv: '100%' },
      { name: 'Ácido Fólico', amount: '400 mcg', dv: '200%' },
      { name: 'Vitamina D3', amount: '10 mcg', dv: '200%' },
      { name: 'Biotina', amount: '30 mcg', dv: '60%' },
    ],
    ingredients: 'Fumarato ferroso, ácido fólico, colecalciferol, biotina, complexo multivitamínico, agente de compactação.',
    allergens: 'Pode conter vestígios de soja. Sem glúten.',
    usage: 'Tomar 1 comprimido por dia, com água, durante uma refeição.',
    warnings: 'Não exceder a dose diária recomendada. Manter fora do alcance de crianças. Grávidas e lactantes devem consultar um profissional de saúde antes de usar, devido ao teor de ferro e vitamina A quando aplicável.',
    storage: 'Conservar em local fresco e seco, ao abrigo da luz solar direta.', stock: true },


  /* Novo produto — adicionado com foto própria fornecida pelo fornecedor */
  { id: 's15', name: 'Hi-Calcium + Vitamina D3', category: 'vitaminas', type: 'suplemento', segment: 'saude', variant: 'bottle', tone: 'ochre', photo: 'calciumD3Tahoe', price: 1500, oldPrice: null, rating: 4.6, reviews: 14, tag: 'Novo',
    desc: 'Comprimidos de cálcio (600 mg) com vitamina D3 (1000 UI), formulados para apoiar ossos fortes e dentes saudáveis no dia a dia. Frasco com 60 comprimidos.',
    benefits: ['Ossos fortes', 'Dentes saudáveis', 'Ajuda a prevenir a osteoporose'],
    servingSize: '1 comprimido', servingsPerContainer: 60,
    nutritionFacts: [
      { name: 'Cálcio', amount: '600 mg', dv: '46%' },
      { name: 'Vitamina D3', amount: '1000 UI', dv: '250%' },
    ],
    ingredients: 'Carbonato de cálcio, colecalciferol (vitamina D3), agente de compactação.',
    allergens: 'Sem glúten. Sem OGM.',
    usage: 'Tomar 1 comprimido por dia, com água, com uma refeição.',
    warnings: 'Não exceder a dose diária recomendada. Manter fora do alcance de crianças. Consulte um profissional de saúde antes de usar se tiver problemas renais ou estiver a tomar outra medicação.',
    storage: 'Conservar em local fresco e seco, abaixo de 25°C.', stock: true },
    { 
  id: 's16', 
  name: 'Ómega-3 Fish Oil',
  photo: 'Omega3FishOil',
  category: 'bem-estar', 
  type: 'suplemento', 
  segment: 'saude', 
  variant: 'bottle', 
  tone: 'ink', 
  price: 2500,
  oldPrice: null,
  rating: 4.7,
  reviews: 98,
  tag: 'Suporta a Saúde Cerebral',
  desc: 'Suplemento alimentar de óleo de peixe rico em ácidos gordos essenciais EPA e DHA, formulado para apoiar a saúde do coração, a função cerebral e a visão. Frasco com 100 softgels.',
  benefits: ['Cuida do coração', 'Melhora a memória e o cérebro', 'Protege a visão'],
  servingSize: '2 softgels',
  servingsPerContainer: 50,
  nutritionFacts: [
    { name: 'Óleo de Peixe Concentrado', amount: '2000 mg', dv: '*' },
    { name: 'EPA (Ácido Eicosapentaenóico)', amount: '720 mg', dv: '*' },
    { name: 'DHA (Ácido Docosahexaenóico)', amount: '480 mg', dv: '*' }
  ],
  ingredients: 'Óleo de peixe puro concentrado, cápsula softgel (gelatina bovina, glicerina vegetal, água purificada), misturas de tocoferóis naturais (antioxidante).',
  allergens: 'Contém derivados de peixe. Não contém glúten. Livre de laticínios.',
  usage: 'Tomar 2 cápsulas softgel por dia, de preferência acompanhadas por uma refeição principal ou conforme orientação profissional.',
  warnings: 'Não exceder a dose diária recomendada. Se estiver grávida, a amamentar, a tomar medicação (especialmente anticoagulantes) ou se tiver uma condição médica, consulte o seu médico antes de usar. Mantenha fora do alcance de crianças.',
  storage: 'Conservar em local fresco e seco, longe da luz solar direta. Manter o frasco bem fechado.', 
  stock: true 
},
{ 
  "id": "s17", 
  "name": "Probiótico Advanced Strength 10 Biliões CFU",
  "photo": "PremiumProbioticSupplement300BillionCFU",
  "category": "bem-estar", 
  "type": "suplemento", 
  "segment": "saude", 
  "variant": "bottle", 
  "tone": "olive", 
  "price": 1500,
  "oldPrice": null, 
  "rating": 4.6, 
  "reviews": 118, 
  "tag": "Saúde Digestiva e Imunológica",
  "desc": "Probiótico Advanced Strength com 10 mil milhões de CFU para promover o equilíbrio da flora intestinal, melhorar a digestão e fortalecer a imunidade. Frasco com 60 cápsulas.",
  "benefits": ["Melhora a digestão", "Equilibra a flora intestinal", "Fortalece a imunidade"],
  "servingSize": "1 cápsula", 
  "servingsPerContainer": 60,
  "nutritionFacts": [
    { "name": "Mistura Probiótica Proprietária", "amount": "10 mil milhões de CFU", "dv": "*" }
  ],
  "ingredients": "Mistura de culturas vivas probióticas, cápsula vegetal (hipromelose, água purificada), celulose microcristalina (estabilizante), estearato de magnésio vegetal (antiaglomerante).",
  "allergens": "Não contém glúten, laticínios, soja ou corantes artificiais.",
  "usage": "Tomar 1 cápsula por dia com água, de preferência junto a uma refeição ou conforme indicação de um profissional de saúde.",
  "warnings": "Não exceder a dose diária recomendada. Se estiver grávida, a amamentar, a tomar medicação ou se tiver alguma condição médica crônica, consulte o seu médico antes de usar. Mantenha fora do alcance de crianças.",
  "storage": "Conservar em local fresco e seco, ao abrigo da luz solar direta. Manter o frasco bem fechado. Verifique o rótulo para confirmar se necessita de refrigeração após aberto.", 
  "stock": true 
},
  {
    id: 'p26',
    name: 'Loções Corporais',
    category: 'corporais',
    type: 'cosmetico',
    segment: 'beleza',
    variant: 'pump',
    tone: 'ink',
    photo: 'royalParya',
    price: 350,
    oldPrice: null,
    rating: 5.0,
    reviews: 0,
    tag: null,
    desc: 'Escolha a loção corporal que prefere: Perfect Wave, Styx Vitamina E ou Royal Parya Rich Nourishing.',
    stock: true,
    variants: [
      {
        id: 'p23',
        name: 'Perfect Wave Body Lotion',
        label: 'Perfect Wave · 200 ml',
        category: 'corporais',
        type: 'cosmetico',
        segment: 'beleza',
        variant: 'pump',
        tone: 'ink',
        photo: 'perfectWaveBodyLotion',
        price: 350,
        oldPrice: null,
        rating: 5.0,
        reviews: 0,
        tag: null,
        desc: 'Loção corporal Perfect Wave de 200 ml para o cuidado diário da pele.',
        benefits: ['Loção corporal para uso diário'],
        ingredients: 'Consultar a embalagem do produto.',
        stock: true
      },
      {
        id: 'p24',
        name: 'Styx Body Lotion Vitamina E',
        label: 'Styx Vitamina E · 200 ml',
        category: 'corporais',
        type: 'cosmetico',
        segment: 'beleza',
        variant: 'pump',
        tone: 'ink',
        photo: 'styxVitaminaEBodyLotion',
        price: 350,
        oldPrice: null,
        rating: 5.0,
        reviews: 0,
        tag: null,
        desc: 'Loção corporal Styx com Vitamina E, em embalagem de 200 ml, para o cuidado diário da pele.',
        benefits: ['Com Vitamina E', 'Loção corporal para uso diário'],
        ingredients: 'Consultar a embalagem do produto.',
        stock: true
      },
      {
        id: 'p25',
        name: 'Royal Parya Body Lotion Rich Nourishing',
        label: 'Royal Parya · 250 ml',
        category: 'corporais',
        type: 'cosmetico',
        segment: 'beleza',
        variant: 'pump',
        tone: 'ink',
        photo: 'royalParya',
        price: 350,
        oldPrice: null,
        rating: 5.0,
        reviews: 0,
        tag: null,
        desc: 'Loção corporal Royal Parya Rich Nourishing de 250 ml, apresentada como loção nutritiva para o cuidado diário da pele.',
        benefits: ['Fórmula Rich Nourishing', 'Loção corporal para uso diário'],
        ingredients: 'Consultar a embalagem do produto.',
        stock: true
      }
    ]
  },

];