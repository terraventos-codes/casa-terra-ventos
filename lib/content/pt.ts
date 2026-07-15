import type { Pillar, Post, FaqItem } from "./types";

export const pillars: Pillar[] = [
  {
    slug: "prea",
    crumb: "O Preá",
    h1: "O Preá",
    sub: "Tudo sobre a vila mais ventada do Ceará, vizinha de Jericoacoara.",
    heroImage: 1,
    heroImageUrl: "https://upload.wikimedia.org/wikipedia/commons/2/2b/Praia_do_prea_-_cruz_-_ceara.jpg",
    sections: [
      {
        heading: "Por que o Preá",
        paragraphs: [
          "O Preá é uma vila de pescadores que virou destino de quem busca vento, praia e sossego. Fica no município de Cruz, no litoral oeste do Ceará, e é vizinho de Jericoacoara. O mar aberto e as lagoas rasas fazem dele um dos points de kitesurf mais consistentes do mundo, com vento praticamente garantido na temporada.",
          "Ao contrário de Jeri, o Preá tem menos aglomeração e mais espaço para respirar. É o lugar ideal para quem quer proximidade das ondas e do vento sem abrir mão de conforto e privacidade.",
        ],
      },
      {
        heading: "O que fazer no Preá",
        list: [
          "Kitesurf e wingfoil na praia e nas lagoas",
          "Passeios de buggy pelas dunas até Jericoacoara",
          "Pôr do sol na duna e nos bares pé na areia",
          "Gastronomia local com frutos do mar frescos",
        ],
      },
      {
        heading: "Onde se hospedar",
        paragraphs: [
          "Ficar dentro de um condomínio de alto padrão, a passos do mar, muda a experiência. A Casa Terra Ventos fica no coração do Preá, em frente ao KiteLodge e ao GKC, com três suítes, área gourmet e espaço externo privativo.",
        ],
      },
    ],
    related: [
      { type: "pillar", slug: "kitesurf", label: "Preá para kitesurf" },
      { type: "post", slug: "chegar", label: "Como chegar no Preá" },
      { type: "post", slug: "fazer", label: "O que fazer além do kite" },
      { type: "post", slug: "comer", label: "Onde comer no Preá" },
    ],
  },
  {
    slug: "kitesurf",
    crumb: "Kitesurf",
    h1: "Kitesurf no Preá",
    sub: "O guia completo do point de kite mais consistente do Brasil.",
    heroImage: 0,
    heroImageUrl: "https://images.unsplash.com/photo-1578060124065-41f863eb9ebe?auto=format&fit=crop&q=80&w=1440",
    sections: [
      {
        heading: "Por que o Preá",
        paragraphs: [
          "O Preá é referência mundial para o kitesurf. O vento entra lateral e constante, perfeito para longas navegadas ao longo da praia, e as lagoas próximas oferecem águas rasas e planas, ideais para quem está evoluindo ou quer treinar manobras.",
        ],
      },
      {
        heading: "Os spots",
        list: [
          "Praia do Preá: mar aberto, vento lateral, muito espaço",
          "Lagoas: água plana para freestyle e primeiras aulas",
          "Downwind: navegue do Preá até os points vizinhos",
        ],
      },
      {
        heading: "Vento e temporada",
        paragraphs: [
          "A temporada de vento forte vai de meados do ano até o começo do ano seguinte. Nesse período o vento sopra quase todos os dias, o que faz do Preá um destino seguro para quem viaja só para velejar. Fora da temporada o vento é mais irregular.",
        ],
      },
      {
        heading: "Para todos os níveis",
        paragraphs: [
          "Com escolas na porta, como o KiteLodge e o GKC, é fácil ter aula, alugar equipamento ou contratar um instrutor. A Casa Terra Ventos é a base ideal: você sai de casa e já está na água.",
        ],
      },
    ],
    related: [
      { type: "pillar", slug: "prea", label: "Sobre o Preá" },
      { type: "post", slug: "epoca", label: "Melhor época de vento" },
      { type: "post", slug: "chegar", label: "Como chegar no Preá" },
      { type: "post", slug: "jeri", label: "Perto de Jericoacoara" },
    ],
  },
];

export const posts: Post[] = [
  {
    slug: "chegar",
    category: "Logística",
    title: "Como chegar no Preá",
    excerpt: "De Fortaleza ou de Jeri, o passo a passo para chegar até a vila.",
    image: 2,
    date: "12 jun 2026",
    sections: [
      {
        heading: "De Fortaleza",
        paragraphs: [
          "Do aeroporto de Fortaleza até o Preá são cerca de três a quatro horas de carro. A maior parte do trajeto é por estrada asfaltada, com o trecho final já próximo da vila. Transfer privativo é a forma mais confortável, e a gente ajuda a organizar.",
        ],
      },
      {
        heading: "De Jericoacoara",
        paragraphs: [
          "Do Preá para Jeri são poucos minutos de buggy ou 4x4 pela praia e pelas dunas. É por isso que muita gente escolhe se hospedar no Preá e visitar Jeri no passeio, com mais tranquilidade e melhor custo.",
        ],
      },
      {
        heading: "Dicas rápidas",
        list: [
          "Combine o transfer com antecedência na temporada",
          "Reserve o passeio de buggy pela casa",
          "Chegue de dia para aproveitar a primeira tarde de vento",
        ],
      },
    ],
  },
  {
    slug: "epoca",
    category: "Kitesurf",
    title: "Melhor época de vento no Preá",
    excerpt: "Quando o vento sopra mais forte e como planejar sua viagem de kite.",
    image: 4,
    date: "3 jun 2026",
    sections: [
      {
        heading: "O calendário do vento",
        paragraphs: [
          "O Preá tem vento na maior parte do ano, mas a temporada forte se concentra do meio do ano até o início do ano seguinte. Nesse período o alísio sopra com constância, garantindo dias de navegação quase ininterruptos.",
        ],
      },
      {
        heading: "Alta e baixa temporada",
        paragraphs: [
          "Na alta, as casas enchem e vale reservar com antecedência. Na baixa, o vento é mais irregular, porém o Preá segue lindo para descansar, curtir as lagoas e o pôr do sol. Se o foco é kite, mire a alta temporada.",
          "Quer garantir suas datas? Entre na lista de espera da temporada e avisamos assim que abrir.",
        ],
      },
    ],
  },
  {
    slug: "jeri",
    category: "Destino",
    title: "Perto de Jericoacoara: por que ficar no Preá",
    excerpt: "O sossego do Preá com Jericoacoara a poucos minutos.",
    image: 3,
    date: "25 mai 2026",
    sections: [
      {
        heading: "Jeri e Preá, lado a lado",
        paragraphs: [
          "Jericoacoara é um dos destinos mais buscados do Brasil, e com razão. Mas ficar em Jeri nem sempre significa a melhor experiência: mais movimento, mais preço e menos privacidade. O Preá oferece o mesmo cenário de dunas, vento e mar, a poucos minutos de Jeri.",
        ],
      },
      {
        heading: "O melhor dos dois",
        paragraphs: [
          "Hospedado no Preá, você tem a estrutura e o vento na porta, e visita Jeri quando quiser, no passeio de buggy. Volta para uma casa espaçosa, com área gourmet e privacidade, longe da agitação.",
        ],
      },
    ],
  },
  {
    slug: "fazer",
    category: "Destino",
    title: "O que fazer no Preá além do kite",
    excerpt: "Dunas, lagoas, pôr do sol e passeios para quem não vive só do vento.",
    image: 1,
    date: "14 mai 2026",
    sections: [
      {
        heading: "Além das ondas",
        paragraphs: [
          "O Preá não é só kite. As dunas rendem passeios de buggy inesquecíveis, as lagoas de água doce são perfeitas para relaxar e o pôr do sol na duna é parada obrigatória.",
        ],
      },
      {
        heading: "Sugestões",
        list: [
          "Passeio de buggy até Jericoacoara e a Pedra Furada",
          "Tarde nas lagoas com rede dentro da água",
          "Pôr do sol na duna com música ao vivo",
          "Stand up paddle e caiaque nas lagoas",
        ],
      },
      {
        heading: "",
        paragraphs: ["Combine seus passeios direto pela casa, a gente organiza tudo."],
      },
    ],
  },
  {
    slug: "comer",
    category: "Destino",
    title: "Onde comer e beber no Preá",
    excerpt: "Frutos do mar frescos, bares pé na areia e a cozinha da própria casa.",
    image: 0,
    date: "2 mai 2026",
    sections: [
      {
        heading: "Sabores do Preá",
        paragraphs: [
          "A vila tem uma cena gastronômica surpreendente para o tamanho: peixes e frutos do mar frescos, cozinha internacional trazida pelos estrangeiros do kite e barracas pé na areia.",
        ],
      },
      {
        heading: "Dicas",
        list: [
          "Frutos do mar frescos direto dos pescadores",
          "Bares pé na areia para o fim de tarde",
          "Opções internacionais na vila",
        ],
      },
      {
        heading: "",
        paragraphs: [
          "E quando quiser ficar em casa, a área gourmet com churrasqueira e a cozinha integrada dão conta do recado.",
        ],
      },
    ],
  },
];

export const faq: FaqItem[] = [
  {
    question: "Como funciona a reserva?",
    answer:
      "Você escolhe as datas e o número de hóspedes e envia a mensagem já pronta pelo WhatsApp. Confirmamos disponibilidade e valores na hora, sem taxa de plataforma.",
  },
  {
    question: "A casa aceita pets?",
    answer: "Sim, seus amigos de quatro patas são bem-vindos. É só avisar na reserva.",
  },
  {
    question: "Qual o horário de check-in?",
    answer: "O check-in é a partir das 15h. Combinamos os detalhes de chegada com você pelo WhatsApp.",
  },
  {
    question: "A casa fica perto dos points de kite?",
    answer: "Fica no coração do Preá, em frente ao KiteLodge e ao GKC, a poucos passos do mar.",
  },
  {
    question: "Vocês ajudam com transfer e aula de kite?",
    answer: "Sim. Organizamos transfer de Fortaleza ou de Jeri, aula de kite e passeios. É só pedir.",
  },
  {
    question: "Qual a melhor época para ir?",
    answer: "A temporada de vento forte vai do meio do ano ao começo do ano seguinte. Na alta, reserve com antecedência.",
  },
];
