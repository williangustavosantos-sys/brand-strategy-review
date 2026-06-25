/**
 * Bilingual copy — written natively, not machine-translated.
 * EN = British English (UK). PT = Brazilian Portuguese (PT-BR).
 * Tone: an independent strategy review. Critical, not celebratory.
 */

export type Bi = { en: string; pt: string };

export const NAV: { id: string; label: Bi }[] = [
  { id: "intro", label: { en: "Introduction", pt: "Introdução" } },
  { id: "context", label: { en: "Market Context", pt: "Contexto" } },
  { id: "global-beauty", label: { en: "Global Beauty", pt: "Beleza Global" } },
  { id: "premium", label: { en: "Premium Market", pt: "Mercado Premium" } },
  { id: "why-luxury", label: { en: "Why Buy Luxury", pt: "Por que Luxo" } },
  { id: "science-brand", label: { en: "Science vs Brand", pt: "Ciência vs Marca" } },
  { id: "desire", label: { en: "Building Desire", pt: "Desejo" } },
  { id: "distribution", label: { en: "Distribution", pt: "Distribuição" } },
  { id: "experience", label: { en: "Experience", pt: "Experiência" } },
  { id: "press", label: { en: "Press Kits", pt: "Press Kits" } },
  { id: "marketing", label: { en: "Luxury Marketing", pt: "Marketing" } },
  { id: "community", label: { en: "Community", pt: "Comunidade" } },
  { id: "loyalty", label: { en: "Loyalty", pt: "Fidelização" } },
  { id: "risks", label: { en: "Key Risks", pt: "Riscos" } },
  { id: "questions", label: { en: "Strategic Questions", pt: "Perguntas" } },
  { id: "vision", label: { en: "My Strategic View", pt: "Minha Visão" } },
];

export const COPY = {
  meta: {
    title: { en: "Brand Strategy Review", pt: "Análise Estratégica da Marca" },
    subtitle: {
      en: "Science · Luxury · Desire · Growth",
      pt: "Ciência · Luxo · Desejo · Crescimento",
    },
    langName: { en: "English", pt: "Português" },
    next: { en: "Next", pt: "Próximo" },
    sourceWord: { en: "Source", pt: "Fonte" },
    sourcesWord: { en: "Sources", pt: "Fontes" },
  },

  hero: {
    eyebrow: { en: "Independent Strategic Review", pt: "Análise Estratégica Independente" },
    lead: {
      en: "A premium beauty house is not built on formulas. It is built on belief — and belief must be engineered as deliberately as the chemistry.",
      pt: "Uma casa de beleza premium não se constrói com fórmulas. Constrói-se com convicção — e a convicção precisa ser arquitetada com o mesmo rigor da química.",
    },
    note: {
      en: "This document is intentionally critical. Its purpose is not to flatter the project, but to stress-test it before the market does.",
      pt: "Este documento é deliberadamente crítico. Seu objetivo não é elogiar o projeto, mas testá-lo sob pressão antes que o mercado o faça.",
    },
    scroll: { en: "Begin", pt: "Começar" },
  },

  context: {
    eyebrow: { en: "01 — Market Context", pt: "01 — Contexto do Mercado" },
    title: {
      en: "Entering beauty at its hardest, most interesting moment",
      pt: "Entrando na beleza no seu momento mais difícil e mais interessante",
    },
    body: {
      en: "Beauty has just left a decade of easy growth. Volume-led expansion is over; the next cycle rewards brands that can defend price and meaning, not those that simply add SKUs. A new house entering today is not riding a wave — it is choosing to compete in a value-driven market where consumers interrogate every claim.",
      pt: "A beleza acaba de sair de uma década de crescimento fácil. A expansão puxada por volume terminou; o próximo ciclo premia marcas capazes de defender preço e significado, não as que apenas somam SKUs. Uma casa nova que entra hoje não pega uma onda — ela escolhe competir num mercado guiado por valor, em que o consumidor questiona cada promessa.",
    },
    cards: [
      {
        title: { en: "Growth is slowing", pt: "O crescimento desacelera" },
        text: {
          en: "Beauty grew ~7% a year from 2022–2024. McKinsey now expects ~5% annually through 2030 — a deliberate shift from volume to value.",
          pt: "A beleza cresceu ~7% ao ano entre 2022–2024. A McKinsey projeta agora ~5% ao ano até 2030 — uma mudança deliberada de volume para valor.",
        },
      },
      {
        title: { en: "The shopper is sceptical", pt: "O consumidor está cético" },
        text: {
          en: "Value pressure is climbing. Buyers now demand proof, provenance and performance before they pay a premium.",
          pt: "A pressão por valor aumenta. O comprador exige prova, procedência e performance antes de pagar mais.",
        },
      },
      {
        title: { en: "Specialists are winning", pt: "Os especialistas vencem" },
        text: {
          en: "In luxury, over 70% of brands that grew in 2025 were specialists — not generalists. Focus beats breadth.",
          pt: "No luxo, mais de 70% das marcas que cresceram em 2025 eram especialistas — não generalistas. Foco vence amplitude.",
        },
      },
    ],
    provocation: {
      en: "A full range — shampoo, haircare, skincare, body, anti-ageing, men and women, every age — is the strategy of a generalist. The data says generalists are losing. Where, exactly, is the spike of focus?",
      pt: "Uma linha completa — shampoo, cabelo, skincare, corpo, anti-aging, homens e mulheres, todas as idades — é a estratégia de um generalista. Os dados dizem que generalistas estão perdendo. Onde, exatamente, está a ponta de foco?",
    },
  },

  globalBeauty: {
    eyebrow: { en: "02 — Global Beauty Market", pt: "02 — Mercado Global de Beleza" },
    title: {
      en: "A $590bn prize by 2030 — but not evenly shared",
      pt: "Um prêmio de US$ 590 bi até 2030 — mas mal distribuído",
    },
    body: {
      en: "The market valued at roughly $441bn in 2024 is set to approach $590bn by 2030 across its core categories. The headline is healthy. The detail is not: growth concentrates in specific categories and price tiers. Fragrance leads; haircare is resilient; make-up lags. A new house must decide which current it is swimming in.",
      pt: "O mercado avaliado em cerca de US$ 441 bi em 2024 deve se aproximar de US$ 590 bi até 2030 nas categorias centrais. O título é saudável. O detalhe não é: o crescimento se concentra em categorias e faixas de preço específicas. Fragrância lidera; cabelo resiste; maquiagem fica para trás. Uma casa nova precisa decidir em qual corrente vai nadar.",
    },
    chartTitle: {
      en: "Global beauty market — core categories (USD bn)",
      pt: "Mercado global de beleza — categorias centrais (US$ bi)",
    },
    cagrTitle: {
      en: "Category growth to 2030 (CAGR)",
      pt: "Crescimento por categoria até 2030 (CAGR)",
    },
    insight: {
      en: "Fragrance is forecast to drive ~23% of all beauty growth — the fastest, most defensible engine of desire. A premium house that ignores scent ignores its highest-margin emotional weapon.",
      pt: "A fragrância deve impulsionar ~23% de todo o crescimento da beleza — o motor de desejo mais rápido e mais defensável. Uma casa premium que ignora o olfato ignora sua arma emocional de maior margem.",
    },
  },

  premium: {
    eyebrow: { en: "03 — The Premium Market", pt: "03 — Mercado Premium" },
    title: {
      en: "The premium paradox: little volume, enormous value",
      pt: "O paradoxo premium: pouco volume, valor enorme",
    },
    body: {
      en: "Luxury and prestige beauty take only around 12% of all units sold, yet capture roughly 28% of all value. That gap is the entire business case for going premium — margin per gram, not units per shelf. But the same gap is a warning: premium is a game of price defence, and price is only defensible when meaning is.",
      pt: "A beleza de luxo e prestígio responde por apenas ~12% das unidades vendidas, mas captura cerca de 28% de todo o valor. Esse hiato é toda a tese de ir para o premium — margem por grama, não unidades por prateleira. Mas o mesmo hiato é um alerta: premium é um jogo de defesa de preço, e preço só se defende quando o significado também se defende.",
    },
    valueLabel: { en: "Share of value", pt: "Participação no valor" },
    volumeLabel: { en: "Share of volume", pt: "Participação no volume" },
    trajTitle: {
      en: "Prestige cosmetics revenue (USD bn)",
      pt: "Receita de cosméticos de prestígio (US$ bi)",
    },
    adjacentTitle: {
      en: "Two premium engines worth designing around",
      pt: "Dois motores premium que valem ser priorizados",
    },
    antiAging: {
      label: { en: "Anti-ageing / longevity", pt: "Anti-aging / longevidade" },
      text: {
        en: "From ~$52bn (2024) toward ~$78bn by 2030, ~7% CAGR. The science narrative lives here.",
        pt: "De ~US$ 52 bi (2024) para ~US$ 78 bi até 2030, ~7% CAGR. A narrativa científica vive aqui.",
      },
    },
    mensGrooming: {
      label: { en: "Men's grooming", pt: "Cuidados masculinos" },
      text: {
        en: "~$62bn in 2025; premium male skincare among the fastest sub-segments at ~7.5% CAGR.",
        pt: "~US$ 62 bi em 2025; o skincare masculino premium está entre os subsegmentos que mais crescem, ~7,5% CAGR.",
      },
    },
    provocation: {
      en: "28% of value sits in premium. Hundreds of well-funded houses are fighting for it. What is your unfair share, and why would it be yours rather than L'Oréal Luxe's or Estée Lauder's?",
      pt: "28% do valor está no premium. Centenas de casas bem capitalizadas disputam isso. Qual é a sua fatia injusta, e por que ela seria sua e não da L'Oréal Luxe ou da Estée Lauder?",
    },
  },

  whyLuxury: {
    eyebrow: { en: "04 — Why People Buy Luxury", pt: "04 — Por que Compram Luxo" },
    title: {
      en: "Nobody pays £390 for a moisturiser. They pay for meaning.",
      pt: "Ninguém paga R$ 2.000 por um hidratante. Paga por significado.",
    },
    body: {
      en: "The product is the ticket of entry, not the reason. Research in Psychology & Marketing shows the desire for social status and public self-consciousness directly raises willingness to pay for luxury. People buy meaning, status, belonging, trust and experience. A premium beauty brand is a meaning factory that happens to sell cream.",
      pt: "O produto é o ingresso, não o motivo. Pesquisas em Psychology & Marketing mostram que o desejo de status social e a autoconsciência pública elevam diretamente a disposição a pagar por luxo. As pessoas compram significado, status, pertencimento, confiança e experiência. Uma marca de beleza premium é uma fábrica de significado que por acaso vende creme.",
    },
    pillars: [
      {
        k: { en: "Meaning", pt: "Significado" },
        v: {
          en: "A worldview the buyer wants to be associated with.",
          pt: "Uma visão de mundo com a qual o comprador quer ser associado.",
        },
      },
      {
        k: { en: "Status", pt: "Status" },
        v: {
          en: "A visible signal of taste, knowledge or success.",
          pt: "Um sinal visível de bom gosto, conhecimento ou sucesso.",
        },
      },
      {
        k: { en: "Belonging", pt: "Pertencimento" },
        v: {
          en: "Entry into a tribe with shared codes and language.",
          pt: "Entrada numa tribo com códigos e linguagem próprios.",
        },
      },
      {
        k: { en: "Trust", pt: "Confiança" },
        v: {
          en: "Confidence the result — and the story — are real.",
          pt: "A certeza de que o resultado — e a história — são reais.",
        },
      },
      {
        k: { en: "Experience", pt: "Experiência" },
        v: {
          en: "A ritual that feels better than the alternative.",
          pt: "Um ritual que se sente melhor que a alternativa.",
        },
      },
    ],
    example: {
      en: "Hermès never discounts and rarely advertises product specs. It sells scarcity, craft and a code. Aesop sells an intellectual, almost monastic worldview through stores that feel like galleries. In both cases the object is secondary to the meaning. Which of these levers does this brand actually own?",
      pt: "A Hermès nunca dá desconto e quase não anuncia especificações de produto. Ela vende escassez, artesanato e um código. A Aesop vende uma visão de mundo intelectual, quase monástica, por meio de lojas que parecem galerias. Nos dois casos, o objeto é secundário ao significado. Qual dessas alavancas esta marca de fato possui?",
    },
  },

  scienceBrand: {
    eyebrow: { en: "05 — Science vs Brand", pt: "05 — Ciência versus Marca" },
    title: {
      en: "Science earns trust. Brand earns desire. You need both — and they are not the same job.",
      pt: "A ciência conquista confiança. A marca conquista desejo. Você precisa das duas — e elas não são o mesmo trabalho.",
    },
    body: {
      en: "Augustinus Bader is a clinical scientist's 30-year research story — TFC8 — sold at ~$265 for 50ml. La Mer is a myth — 'Miracle Broth' — sold at ~$390. SkinCeuticals wins dermatologists with peer-reviewed actives. Each commands a premium, but for different reasons. Science alone is commoditised the moment a competitor publishes a similar study. Desire is what survives the comparison table.",
      pt: "A Augustinus Bader é a história de 30 anos de pesquisa de um cientista clínico — o TFC8 — vendida a ~US$ 265 por 50ml. A La Mer é um mito — o 'Miracle Broth' — vendida a ~US$ 390. A SkinCeuticals conquista dermatologistas com ativos revisados por pares. Cada uma cobra um prêmio, mas por razões diferentes. A ciência sozinha vira commodity no instante em que um concorrente publica um estudo parecido. O desejo é o que sobrevive à tabela comparativa.",
    },
    axisTitle: {
      en: "Two axes, four outcomes",
      pt: "Dois eixos, quatro resultados",
    },
    quadrants: [
      {
        t: { en: "Commodity", pt: "Commodity" },
        d: { en: "Low science, low desire — competes only on price.", pt: "Pouca ciência, pouco desejo — compete só por preço." },
      },
      {
        t: { en: "Lab brand", pt: "Marca de laboratório" },
        d: { en: "High science, low desire — respected, rarely craved.", pt: "Muita ciência, pouco desejo — respeitada, raramente desejada." },
      },
      {
        t: { en: "Hype brand", pt: "Marca de hype" },
        d: { en: "High desire, low proof — fragile when scrutinised.", pt: "Muito desejo, pouca prova — frágil sob escrutínio." },
      },
      {
        t: { en: "Icon", pt: "Ícone" },
        d: { en: "High science AND high desire — defensible premium.", pt: "Muita ciência E muito desejo — premium defensável." },
      },
    ],
    ladderTitle: {
      en: "What people actually pay (per 50ml, USD)",
      pt: "O que as pessoas pagam de fato (por 50ml, US$)",
    },
    provocation: {
      en: "Scientific authority builds trust. But trust is table stakes in 2026 — every serious brand has a clinical claim. So the harder question stands: once the buyer trusts you, what makes them desire you?",
      pt: "A autoridade científica constrói confiança. Mas confiança é o mínimo em 2026 — toda marca séria tem um estudo clínico. Então a pergunta difícil permanece: depois que o comprador confia em você, o que faz com que ele deseje você?",
    },
  },

  desire: {
    eyebrow: { en: "06 — Building Desire", pt: "06 — Construção de Desejo" },
    title: {
      en: "Desire is manufactured — scarcity, ritual, narrative, restraint",
      pt: "O desejo é fabricado — escassez, ritual, narrativa, contenção",
    },
    body: {
      en: "Desire does not arrive from a good formula. It is engineered through deliberate choices: what you withhold, how you reveal, the story you repeat, and the discipline to say no. The most desired houses are defined as much by what they refuse as by what they offer.",
      pt: "O desejo não nasce de uma boa fórmula. Ele é construído por escolhas deliberadas: o que você retém, como você revela, a história que você repete e a disciplina de dizer não. As casas mais desejadas se definem tanto pelo que recusam quanto pelo que oferecem.",
    },
    levers: [
      {
        t: { en: "Scarcity", pt: "Escassez" },
        d: {
          en: "Limited drops, waitlists, allocation. Availability kills aura.",
          pt: "Edições limitadas, listas de espera, alocação. Disponibilidade mata a aura.",
        },
      },
      {
        t: { en: "Ritual", pt: "Ritual" },
        d: {
          en: "A repeatable gesture the product demands — the way it opens, applies, smells.",
          pt: "Um gesto repetível que o produto exige — como abre, como se aplica, como cheira.",
        },
      },
      {
        t: { en: "Narrative", pt: "Narrativa" },
        d: {
          en: "One founding myth, told identically for years. Consistency compounds.",
          pt: "Um único mito fundador, contado de forma idêntica por anos. Consistência se acumula.",
        },
      },
      {
        t: { en: "Restraint", pt: "Contenção" },
        d: {
          en: "Few products, few words, much white space. Confidence whispers.",
          pt: "Poucos produtos, poucas palavras, muito espaço em branco. A confiança sussurra.",
        },
      },
    ],
    provocation: {
      en: "A broad, all-ages, all-genders launch line is the opposite of scarcity and restraint. The portfolio strategy and the desire strategy are, today, in direct conflict.",
      pt: "Uma linha de lançamento ampla, para todas as idades e gêneros, é o oposto de escassez e contenção. A estratégia de portfólio e a estratégia de desejo estão, hoje, em conflito direto.",
    },
  },

  distribution: {
    eyebrow: { en: "07 — Premium Distribution", pt: "07 — Distribuição Premium" },
    title: {
      en: "Where you are sold is what you are worth",
      pt: "Onde você é vendido é o quanto você vale",
    },
    body: {
      en: "Distribution is not logistics — it is positioning made physical. A premium brand on the wrong shelf is no longer premium. The choice between owned channels, selective retail and marketplaces is a choice about who is allowed to touch the brand, and at what price discipline.",
      pt: "Distribuição não é logística — é posicionamento tornado físico. Uma marca premium na prateleira errada deixa de ser premium. A escolha entre canais próprios, varejo seletivo e marketplaces é uma escolha sobre quem pode tocar a marca, e sob qual disciplina de preço.",
    },
    channels: [
      {
        t: { en: "Owned (DTC + flagship)", pt: "Próprio (DTC + flagship)" },
        pros: { en: "Full control of price, data and ritual.", pt: "Controle total de preço, dados e ritual." },
        cons: { en: "Slow reach; you must build the traffic.", pt: "Alcance lento; você precisa construir o tráfego." },
      },
      {
        t: { en: "Selective retail", pt: "Varejo seletivo" },
        pros: { en: "Borrowed credibility, curated adjacency.", pt: "Credibilidade emprestada, vizinhança curada." },
        cons: { en: "Margin share; gatekeepers set the terms.", pt: "Divisão de margem; o varejo dita as regras." },
      },
      {
        t: { en: "Marketplaces", pt: "Marketplaces" },
        pros: { en: "Scale and convenience, fast.", pt: "Escala e conveniência, rápido." },
        cons: { en: "Price erosion, counterfeits, no aura.", pt: "Erosão de preço, falsificações, nenhuma aura." },
      },
    ],
    provocation: {
      en: "The fastest revenue is almost always the most damaging to a young premium brand. Will the plan resist the marketplace temptation in year one — when it is most tempting and least affordable?",
      pt: "A receita mais rápida quase sempre é a mais danosa para uma marca premium jovem. O plano vai resistir à tentação do marketplace no primeiro ano — quando ela é mais sedutora e menos acessível?",
    },
  },

  experience: {
    eyebrow: { en: "08 — Customer Experience", pt: "08 — Experiência do Cliente" },
    title: {
      en: "The unboxing is the product's first sentence",
      pt: "O unboxing é a primeira frase do produto",
    },
    body: {
      en: "In premium beauty, experience is not service — it is the proof of price. The weight of the jar, the resistance of the lid, the temperature of the email after purchase: each is evidence that the promise is real. Most new brands invest in the formula and improvise the experience. The order should be reversed in everything the customer can feel.",
      pt: "Na beleza premium, experiência não é atendimento — é a prova do preço. O peso do pote, a resistência da tampa, a temperatura do e-mail após a compra: cada detalhe é evidência de que a promessa é real. A maioria das marcas novas investe na fórmula e improvisa a experiência. A ordem deveria se inverter em tudo que o cliente pode sentir.",
    },
    moments: [
      { t: { en: "Discovery", pt: "Descoberta" }, d: { en: "First impression sets the price expectation.", pt: "A primeira impressão define a expectativa de preço." } },
      { t: { en: "Purchase", pt: "Compra" }, d: { en: "Friction here reads as cheapness.", pt: "Atrito aqui é lido como barateza." } },
      { t: { en: "Unboxing", pt: "Unboxing" }, d: { en: "The single most shareable moment you own.", pt: "O momento mais compartilhável que você possui." } },
      { t: { en: "Ritual", pt: "Ritual" }, d: { en: "Daily use is where loyalty is truly earned.", pt: "O uso diário é onde a fidelidade se conquista de fato." } },
      { t: { en: "Re-order", pt: "Recompra" }, d: { en: "The quiet test of whether any of it worked.", pt: "O teste silencioso de se algo disso funcionou." } },
    ],
    provocation: {
      en: "What emotion should the customer feel in the three seconds after the box opens? If the answer is not specific and rehearsed, the experience is being left to chance.",
      pt: "Qual emoção o cliente deve sentir nos três segundos após abrir a caixa? Se a resposta não for específica e ensaiada, a experiência está sendo deixada ao acaso.",
    },
  },

  press: {
    eyebrow: { en: "09 — Press Kits", pt: "09 — Press Kits" },
    title: {
      en: "Earned credibility you cannot buy with ad spend",
      pt: "Credibilidade conquistada que verba de mídia não compra",
    },
    body: {
      en: "Press and seeding are not vanity — they are third-party validation, the most trusted form of proof in beauty. A considered press kit to the right editors and dermatologists buys authority that paid media cannot. But seeding without a story is just expensive sampling; the kit must carry the myth, not only the bottle.",
      pt: "Imprensa e seeding não são vaidade — são validação de terceiros, a forma de prova mais confiável na beleza. Um press kit bem pensado para os editores e dermatologistas certos compra autoridade que mídia paga não compra. Mas seeding sem história é só amostragem cara; o kit precisa carregar o mito, não só o frasco.",
    },
    elements: [
      { t: { en: "The myth", pt: "O mito" }, d: { en: "One founder story, told with discipline.", pt: "Uma história de fundador, contada com disciplina." } },
      { t: { en: "The proof", pt: "A prova" }, d: { en: "Clinical data, ingredients, provenance.", pt: "Dados clínicos, ingredientes, procedência." } },
      { t: { en: "The object", pt: "O objeto" }, d: { en: "An item editors want to photograph.", pt: "Um objeto que os editores querem fotografar." } },
      { t: { en: "The voice", pt: "A voz" }, d: { en: "A spokesperson with genuine authority.", pt: "Um porta-voz com autoridade genuína." } },
    ],
    provocation: {
      en: "If a beauty editor received the kit with no logo and no price, would they still write about it? That is the real test of whether the story stands on its own.",
      pt: "Se uma editora de beleza recebesse o kit sem logotipo e sem preço, ainda assim ela escreveria sobre ele? Esse é o verdadeiro teste de se a história se sustenta sozinha.",
    },
  },

  marketing: {
    eyebrow: { en: "10 — Luxury Marketing", pt: "10 — Marketing de Luxo" },
    title: {
      en: "Luxury marketing sells less, not more — and charges for the difference",
      pt: "O marketing de luxo vende menos, não mais — e cobra pela diferença",
    },
    body: {
      en: "Mass marketing maximises reach. Luxury marketing maximises meaning per impression. It is slower, quieter and more expensive per contact, and it refuses the tactics — constant discounting, performance-only funnels, ubiquity — that erode pricing power. The discipline is in what you choose not to do.",
      pt: "O marketing de massa maximiza alcance. O marketing de luxo maximiza significado por impressão. Ele é mais lento, mais silencioso e mais caro por contato, e recusa as táticas — desconto constante, funis só de performance, onipresença — que corroem o poder de preço. A disciplina está no que você escolhe não fazer.",
    },
    contrasts: [
      { mass: { en: "Reach everyone", pt: "Alcançar todos" }, luxe: { en: "Reach the right few", pt: "Alcançar os poucos certos" } },
      { mass: { en: "Discount to convert", pt: "Descontar para converter" }, luxe: { en: "Never discount the icon", pt: "Nunca descontar o ícone" } },
      { mass: { en: "Say everything", pt: "Dizer tudo" }, luxe: { en: "Withhold and intrigue", pt: "Reter e intrigar" } },
      { mass: { en: "Chase the algorithm", pt: "Perseguir o algoritmo" }, luxe: { en: "Build a world", pt: "Construir um mundo" } },
    ],
    provocation: {
      en: "Performance marketing can buy a first purchase, but it cannot manufacture desire — and it quietly trains customers to wait for the next promotion. What is the plan to grow without addicting the brand to discounts?",
      pt: "O marketing de performance pode comprar a primeira compra, mas não fabrica desejo — e, em silêncio, ensina o cliente a esperar a próxima promoção. Qual é o plano para crescer sem viciar a marca em desconto?",
    },
  },

  community: {
    eyebrow: { en: "11 — Community", pt: "11 — Comunidade" },
    title: {
      en: "A brand people defend, not just buy",
      pt: "Uma marca que as pessoas defendem, não só compram",
    },
    body: {
      en: "Community is the cheapest distribution and the most expensive to fake. When customers see themselves in the brand's worldview, they become unpaid sales force and free quality control. But community cannot be manufactured by a hashtag — it forms around a clear point of view that some people will dislike. Brands afraid to exclude rarely build belonging.",
      pt: "Comunidade é a distribuição mais barata e a mais cara de falsificar. Quando o cliente se vê na visão de mundo da marca, ele vira força de vendas não remunerada e controle de qualidade gratuito. Mas comunidade não se fabrica com uma hashtag — ela se forma em torno de um ponto de vista claro, que algumas pessoas vão rejeitar. Marcas com medo de excluir raramente constroem pertencimento.",
    },
    layers: [
      { t: { en: "Point of view", pt: "Ponto de vista" }, d: { en: "A belief worth taking sides over.", pt: "Uma convicção pela qual vale tomar partido." } },
      { t: { en: "Rituals & codes", pt: "Rituais e códigos" }, d: { en: "Shared language only insiders use.", pt: "Linguagem própria que só os de dentro usam." } },
      { t: { en: "Access", pt: "Acesso" }, d: { en: "Something members get that others don't.", pt: "Algo que os membros têm e os outros não." } },
      { t: { en: "Recognition", pt: "Reconhecimento" }, d: { en: "The brand sees and rewards its people.", pt: "A marca enxerga e recompensa sua gente." } },
    ],
    provocation: {
      en: "A brand that tries to be for everyone — every age, every gender, every need — gives no one a reason to feel chosen. Who, specifically, is this brand willing to not be for?",
      pt: "Uma marca que tenta ser para todos — toda idade, todo gênero, toda necessidade — não dá a ninguém um motivo para se sentir escolhido. Para quem, especificamente, esta marca está disposta a não ser?",
    },
  },

  loyalty: {
    eyebrow: { en: "12 — Loyalty", pt: "12 — Fidelização" },
    title: {
      en: "The first sale is marketing. The second is the business.",
      pt: "A primeira venda é marketing. A segunda é o negócio.",
    },
    body: {
      en: "In beauty, average retention sits at only 20–30%, yet repeat customers spend ~30% more within six months and ~45% more over three years. The economics of a premium house live in re-order, not acquisition. A brand without a deliberate repurchase architecture is renting customers it has already paid to acquire.",
      pt: "Na beleza, a retenção média fica em apenas 20–30%, mas clientes recorrentes gastam ~30% a mais em seis meses e ~45% a mais em três anos. A economia de uma casa premium vive na recompra, não na aquisição. Uma marca sem uma arquitetura deliberada de recompra está alugando clientes que já pagou para conquistar.",
    },
    upliftTitle: {
      en: "Spend uplift from repeat customers",
      pt: "Aumento de gasto de clientes recorrentes",
    },
    mechanics: [
      { t: { en: "Replenishment", pt: "Reposição" }, d: { en: "Consumable products with a natural cycle.", pt: "Produtos de consumo com ciclo natural." } },
      { t: { en: "Membership", pt: "Adesão" }, d: { en: "Status and access, not just points.", pt: "Status e acesso, não só pontos." } },
      { t: { en: "Ritual lock-in", pt: "Fixação por ritual" }, d: { en: "A routine that feels wrong to break.", pt: "Uma rotina que dá errado quebrar." } },
    ],
    provocation: {
      en: "What, precisely, is the repurchase strategy — and is it designed into the product cycle, or hoped for after the sale?",
      pt: "Qual é, exatamente, a estratégia de recompra — e ela está desenhada dentro do ciclo do produto, ou apenas esperada depois da venda?",
    },
  },

  risks: {
    eyebrow: { en: "13 — Key Risks", pt: "13 — Principais Riscos" },
    title: {
      en: "The blind spots most likely to break this brand",
      pt: "Os pontos cegos com maior chance de quebrar esta marca",
    },
    body: {
      en: "A credible review names the failure modes before launch. None of these are fatal — but each is unaddressed in most early plans, and together they describe how most premium beauty launches quietly stall.",
      pt: "Uma análise séria nomeia os modos de falha antes do lançamento. Nenhum é fatal — mas cada um costuma ficar sem resposta na maioria dos planos iniciais, e juntos eles descrevem como a maioria dos lançamentos premium trava em silêncio.",
    },
    items: [
      {
        t: { en: "Range too broad", pt: "Linha ampla demais" },
        sev: { en: "High", pt: "Alto" },
        d: {
          en: "Shampoo to anti-ageing, men and women, all ages — diffuses positioning and capital across categories that each have entrenched specialists.",
          pt: "De shampoo a anti-aging, homens e mulheres, todas as idades — dispersa posicionamento e capital em categorias que já têm especialistas consolidados.",
        },
      },
      {
        t: { en: "Copyable model", pt: "Modelo copiável" },
        sev: { en: "High", pt: "Alto" },
        d: {
          en: "If the edge is formula or packaging, a larger house can replicate it in a season. Where is the moat that survives imitation?",
          pt: "Se o diferencial é fórmula ou embalagem, uma casa maior copia em uma temporada. Onde está o fosso que sobrevive à imitação?",
        },
      },
      {
        t: { en: "Discount dependency", pt: "Dependência de desconto" },
        sev: { en: "Medium", pt: "Médio" },
        d: {
          en: "Performance-led growth trains customers to wait for promotions and erodes the premium it is meant to build.",
          pt: "Crescimento puxado por performance ensina o cliente a esperar promoção e corrói o premium que deveria construir.",
        },
      },
      {
        t: { en: "Undifferentiated science", pt: "Ciência indiferenciada" },
        sev: { en: "Medium", pt: "Médio" },
        d: {
          en: "Everyone claims a clinical study. Without a proprietary, ownable proof point, the science narrative is generic.",
          pt: "Todo mundo alega um estudo clínico. Sem um ponto de prova proprietário e apropriável, a narrativa científica é genérica.",
        },
      },
      {
        t: { en: "Soft luxury demand", pt: "Demanda de luxo fraca" },
        sev: { en: "Medium", pt: "Médio" },
        d: {
          en: "The luxury consumer base shrank from ~400m (2022) to ~340m (2025). Fewer buyers, more discerning — a harder entry window.",
          pt: "A base de consumidores de luxo encolheu de ~400 mi (2022) para ~340 mi (2025). Menos compradores, mais exigentes — uma janela de entrada mais difícil.",
        },
      },
      {
        t: { en: "Founder-dependent story", pt: "História refém do fundador" },
        sev: { en: "Low", pt: "Baixo" },
        d: {
          en: "If the narrative rests on one person, the brand cannot scale beyond their bandwidth or outlast their involvement.",
          pt: "Se a narrativa depende de uma só pessoa, a marca não escala além da banda dela nem sobrevive à sua saída.",
        },
      },
    ],
  },

  questions: {
    eyebrow: { en: "14 — Strategic Questions", pt: "14 — Perguntas Estratégicas" },
    title: {
      en: "Six questions for the founder",
      pt: "Seis perguntas para o fundador",
    },
    body: {
      en: "The purpose of this meeting is not agreement — it is pressure. Tap each card. If an answer is not crisp, that is precisely where the work is.",
      pt: "O objetivo desta reunião não é concordância — é pressão. Toque em cada card. Se uma resposta não for nítida, é exatamente ali que está o trabalho.",
    },
    tapHint: { en: "Tap to reveal why it matters", pt: "Toque para revelar por que importa" },
    items: [
      {
        q: { en: "What makes this brand impossible to copy?", pt: "O que torna esta marca impossível de copiar?" },
        why: {
          en: "Formula and packaging are copyable. Moats are built from story, community, ritual and trust accumulated over time.",
          pt: "Fórmula e embalagem são copiáveis. Fossos se constroem com história, comunidade, ritual e confiança acumulados no tempo.",
        },
      },
      {
        q: { en: "Remove the logo from the box — what still makes the product unique?", pt: "Tire o logotipo da embalagem — o que ainda torna o produto único?" },
        why: {
          en: "If nothing remains, the value lives in the label, not the product — and labels are the easiest thing to out-spend.",
          pt: "Se nada resta, o valor está no rótulo, não no produto — e rótulos são a coisa mais fácil de superar com verba.",
        },
      },
      {
        q: { en: "What emotion should the customer feel when they open the box?", pt: "Qual emoção o cliente deve sentir ao abrir a embalagem?" },
        why: {
          en: "If the emotion is not named, it cannot be designed — and the most shareable moment is being left to luck.",
          pt: "Se a emoção não é nomeada, não pode ser desenhada — e o momento mais compartilhável fica entregue à sorte.",
        },
      },
      {
        q: { en: "Scientific authority builds trust. What builds desire?", pt: "A autoridade científica gera confiança. O que gera desejo?" },
        why: {
          en: "Trust is necessary but not sufficient. Desire is a separate, deliberate construction — and the harder one.",
          pt: "Confiança é necessária, mas não suficiente. Desejo é uma construção separada e deliberada — e a mais difícil.",
        },
      },
      {
        q: { en: "What is the repurchase strategy?", pt: "Qual é a estratégia de recompra?" },
        why: {
          en: "The business is in the second purchase. If repurchase is not designed, the economics do not close.",
          pt: "O negócio está na segunda compra. Se a recompra não é desenhada, a conta não fecha.",
        },
      },
      {
        q: { en: "What stops a far larger company from copying this model?", pt: "O que impede uma empresa muito maior de copiar esse modelo?" },
        why: {
          en: "Estée Lauder and L'Oréal have more capital, science and shelf. Your defence must be something they cannot simply buy.",
          pt: "Estée Lauder e L'Oréal têm mais capital, ciência e prateleira. Sua defesa precisa ser algo que elas não possam simplesmente comprar.",
        },
      },
    ],
  },

  vision: {
    eyebrow: { en: "15 — My Strategic View", pt: "15 — Minha Visão Estratégica" },
    title: {
      en: "Narrow it, own it, ritualise it — then let it grow",
      pt: "Estreitar, possuir, ritualizar — e então deixar crescer",
    },
    body: {
      en: "The opportunity is real, but the current plan is a generalist's plan in a specialist's market. My recommendation is to win narrow before going broad: one hero category, one ownable proof point, one ritual, one customer the brand is unapologetically for. Earn the right to extend; do not assume it.",
      pt: "A oportunidade é real, mas o plano atual é o plano de um generalista num mercado de especialistas. Minha recomendação é vencer estreito antes de ir amplo: uma categoria-herói, um ponto de prova apropriável, um ritual, um cliente para quem a marca seja sem pedir desculpas. Conquiste o direito de estender; não o presuma.",
    },
    moves: [
      {
        t: { en: "1 — Choose one spike", pt: "1 — Escolher uma ponta" },
        d: {
          en: "Lead with a single hero category (likely anti-ageing or fragrance, the fastest premium engines) instead of a full range.",
          pt: "Liderar com uma única categoria-herói (provavelmente anti-aging ou fragrância, os motores premium mais rápidos) em vez de uma linha completa.",
        },
      },
      {
        t: { en: "2 — Own a proof point", pt: "2 — Possuir uma prova" },
        d: {
          en: "Secure one proprietary, defensible claim — an ingredient, a method, a result no competitor can echo.",
          pt: "Garantir uma alegação proprietária e defensável — um ativo, um método, um resultado que nenhum concorrente possa repetir.",
        },
      },
      {
        t: { en: "3 — Engineer the ritual", pt: "3 — Arquitetar o ritual" },
        d: {
          en: "Design the unboxing and daily use as deliberately as the formula — the experience is the proof of price.",
          pt: "Desenhar o unboxing e o uso diário com o mesmo rigor da fórmula — a experiência é a prova do preço.",
        },
      },
      {
        t: { en: "4 — Choose who to exclude", pt: "4 — Escolher quem excluir" },
        d: {
          en: "Pick the one customer the brand is for. Belonging requires a border.",
          pt: "Escolher o único cliente para quem a marca existe. Pertencimento exige uma fronteira.",
        },
      },
      {
        t: { en: "5 — Protect price", pt: "5 — Proteger o preço" },
        d: {
          en: "No marketplace, no early discounting. Grow through desire and re-order, not promotion.",
          pt: "Sem marketplace, sem desconto precoce. Crescer por desejo e recompra, não por promoção.",
        },
      },
      {
        t: { en: "6 — Earn the extension", pt: "6 — Conquistar a extensão" },
        d: {
          en: "Add categories only once the first one is undeniable. Breadth is a reward, not a launch strategy.",
          pt: "Adicionar categorias só quando a primeira for inegável. Amplitude é recompensa, não estratégia de lançamento.",
        },
      },
    ],
    closing: {
      en: "Build the meaning factory first. The product line is how it scales — not how it begins.",
      pt: "Construa primeiro a fábrica de significado. A linha de produtos é como ela escala — não como ela começa.",
    },
  },
};
