import type { Pillar, Post, FaqItem } from "./types";

export const pillars: Pillar[] = [
  {
    slug: "prea",
    crumb: "Preá",
    h1: "Preá",
    sub: "Todo sobre el pueblo con más viento de Ceará, vecino de Jericoacoara.",
    heroImage: 1,
    heroImageUrl: "https://upload.wikimedia.org/wikipedia/commons/2/2b/Praia_do_prea_-_cruz_-_ceara.jpg",
    sections: [
      {
        heading: "Por qué el Preá",
        paragraphs: [
          "El Preá es un pueblo de pescadores que se convirtió en destino para quienes buscan viento, playa y tranquilidad. Está en el municipio de Cruz, en el litoral oeste de Ceará, vecino de Jericoacoara. El mar abierto y las lagunas poco profundas lo convierten en uno de los spots de kitesurf más consistentes del mundo, con viento prácticamente garantizado en temporada.",
          "A diferencia de Jeri, el Preá tiene menos aglomeración y más espacio para respirar. Es el lugar ideal para quienes quieren cercanía con las olas y el viento sin renunciar al confort y la privacidad.",
        ],
      },
      {
        heading: "Qué hacer en el Preá",
        list: [
          "Kitesurf y wingfoil en la playa y las lagunas",
          "Paseos en buggy por las dunas hasta Jericoacoara",
          "Atardecer en la duna y bares frente a la playa",
          "Gastronomía local con mariscos frescos",
        ],
      },
      {
        heading: "Dónde alojarse",
        paragraphs: [
          "Quedarte dentro de un condominio de alto nivel, a pasos del mar, cambia la experiencia. La Casa Terra Ventos está en el corazón del Preá, frente al KiteLodge y al GKC, con tres suites, zona gourmet y espacio exterior privado.",
        ],
      },
    ],
    related: [
      { type: "pillar", slug: "kitesurf", label: "El Preá para el kitesurf" },
      { type: "post", slug: "chegar", label: "Cómo llegar al Preá" },
      { type: "post", slug: "fazer", label: "Qué hacer además del kite" },
      { type: "post", slug: "comer", label: "Dónde comer en el Preá" },
    ],
  },
  {
    slug: "kitesurf",
    crumb: "Kitesurf",
    h1: "Kitesurf en Preá",
    sub: "La guía completa del spot de kite más consistente de Brasil.",
    heroImage: 0,
    heroImageUrl: "https://images.unsplash.com/photo-1578060124065-41f863eb9ebe?auto=format&fit=crop&q=80&w=1440",
    sections: [
      {
        heading: "Por qué el Preá",
        paragraphs: [
          "El Preá es una referencia mundial para el kitesurf. El viento entra lateral y constante, perfecto para navegadas largas a lo largo de la playa, y las lagunas cercanas ofrecen aguas poco profundas y planas, ideales para quienes están progresando o quieren entrenar maniobras.",
        ],
      },
      {
        heading: "Los spots",
        list: [
          "Playa del Preá: mar abierto, viento lateral, mucho espacio",
          "Lagunas: agua plana para freestyle y primeras clases",
          "Downwind: navega del Preá hasta los spots vecinos",
        ],
      },
      {
        heading: "Viento y temporada",
        paragraphs: [
          "La temporada de viento fuerte va de mediados de año hasta comienzos del año siguiente. En ese período el viento sopla casi todos los días, lo que hace del Preá un destino seguro para quien viaja solo para navegar. Fuera de temporada el viento es más irregular.",
        ],
      },
      {
        heading: "Para todos los niveles",
        paragraphs: [
          "Con escuelas en la puerta, como el KiteLodge y el GKC, es fácil tomar una clase, alquilar equipo o contratar un instructor. La Casa Terra Ventos es la base ideal: sales de casa y ya estás en el agua.",
        ],
      },
    ],
    related: [
      { type: "pillar", slug: "prea", label: "Sobre el Preá" },
      { type: "post", slug: "epoca", label: "Mejor época de viento" },
      { type: "post", slug: "chegar", label: "Cómo llegar al Preá" },
      { type: "post", slug: "jeri", label: "Cerca de Jericoacoara" },
    ],
  },
];

export const posts: Post[] = [
  {
    slug: "chegar",
    category: "Logística",
    title: "Cómo llegar al Preá",
    excerpt: "Desde Fortaleza o desde Jeri, el paso a paso para llegar al pueblo.",
    image: 2,
    date: "12 jun 2026",
    sections: [
      {
        heading: "Desde Fortaleza",
        paragraphs: [
          "Desde el aeropuerto de Fortaleza hasta el Preá hay unas tres a cuatro horas en auto. La mayor parte del trayecto es por carretera asfaltada, con el tramo final ya cerca del pueblo. El transfer privado es la opción más cómoda, y te ayudamos a organizarlo.",
        ],
      },
      {
        heading: "Desde Jericoacoara",
        paragraphs: [
          "Del Preá a Jeri son pocos minutos en buggy o 4x4 por la playa y las dunas. Por eso mucha gente elige alojarse en el Preá y visitar Jeri en un paseo, con más tranquilidad y mejor costo.",
        ],
      },
      {
        heading: "Consejos rápidos",
        list: [
          "Coordina el transfer con anticipación en temporada",
          "Reserva el paseo en buggy a través de la casa",
          "Llega de día para aprovechar la primera tarde de viento",
        ],
      },
    ],
  },
  {
    slug: "epoca",
    category: "Kitesurf",
    title: "Mejor época de viento en el Preá",
    excerpt: "Cuándo sopla más fuerte el viento y cómo planear tu viaje de kite.",
    image: 4,
    date: "3 jun 2026",
    sections: [
      {
        heading: "El calendario del viento",
        paragraphs: [
          "El Preá tiene viento la mayor parte del año, pero la temporada fuerte se concentra de mediados de año hasta comienzos del año siguiente. En ese período los alisios soplan con constancia, garantizando días de navegación casi ininterrumpidos.",
        ],
      },
      {
        heading: "Alta y baja temporada",
        paragraphs: [
          "En alta temporada, las casas se llenan y conviene reservar con anticipación. En baja, el viento es más irregular, pero el Preá sigue siendo hermoso para descansar, disfrutar las lagunas y el atardecer. Si el objetivo es el kite, apunta a la alta temporada.",
          "¿Quieres asegurar tus fechas? Únete a la lista de espera de la temporada y te avisamos en cuanto abra.",
        ],
      },
    ],
  },
  {
    slug: "jeri",
    category: "Destino",
    title: "Cerca de Jericoacoara: por qué quedarte en el Preá",
    excerpt: "La tranquilidad del Preá con Jericoacoara a pocos minutos.",
    image: 3,
    date: "25 may 2026",
    sections: [
      {
        heading: "Jeri y el Preá, lado a lado",
        paragraphs: [
          "Jericoacoara es uno de los destinos más buscados de Brasil, y con razón. Pero quedarse en Jeri no siempre significa la mejor experiencia: más movimiento, más precio y menos privacidad. El Preá ofrece el mismo paisaje de dunas, viento y mar, a pocos minutos de Jeri.",
        ],
      },
      {
        heading: "Lo mejor de los dos",
        paragraphs: [
          "Alojado en el Preá, tienes la estructura y el viento en la puerta, y visitas Jeri cuando quieras, en un paseo de buggy. Vuelves a una casa amplia, con zona gourmet y privacidad, lejos del ajetreo.",
        ],
      },
    ],
  },
  {
    slug: "fazer",
    category: "Destino",
    title: "Qué hacer en el Preá además del kite",
    excerpt: "Dunas, lagunas, atardeceres y paseos para quien no vive solo del viento.",
    image: 1,
    date: "14 may 2026",
    sections: [
      {
        heading: "Más allá de las olas",
        paragraphs: [
          "El Preá no es solo kite. Las dunas dan paseos en buggy inolvidables, las lagunas de agua dulce son perfectas para relajarse y el atardecer en la duna es parada obligatoria.",
        ],
      },
      {
        heading: "Sugerencias",
        list: [
          "Paseo en buggy hasta Jericoacoara y la Pedra Furada",
          "Una tarde en las lagunas con hamaca dentro del agua",
          "Atardecer en la duna con música en vivo",
          "Stand up paddle y kayak en las lagunas",
        ],
      },
      {
        heading: "",
        paragraphs: ["Coordina tus paseos directamente con la casa, nosotros organizamos todo."],
      },
    ],
  },
  {
    slug: "comer",
    category: "Destino",
    title: "Dónde comer y beber en el Preá",
    excerpt: "Mariscos frescos, bares frente a la playa y la cocina de la propia casa.",
    image: 0,
    date: "2 may 2026",
    sections: [
      {
        heading: "Sabores del Preá",
        paragraphs: [
          "El pueblo tiene una escena gastronómica sorprendente para su tamaño: pescados y mariscos frescos, cocina internacional traída por los extranjeros del kite y puestos frente a la playa.",
        ],
      },
      {
        heading: "Consejos",
        list: [
          "Mariscos frescos directo de los pescadores",
          "Bares frente a la playa para el final de la tarde",
          "Opciones internacionales en el pueblo",
        ],
      },
      {
        heading: "",
        paragraphs: [
          "Y cuando prefieras quedarte en casa, la zona gourmet con parrilla y la cocina integrada resuelven todo.",
        ],
      },
    ],
  },
];

export const faq: FaqItem[] = [
  {
    question: "¿Cómo funciona la reserva?",
    answer:
      "Eliges las fechas y el número de huéspedes y envías el mensaje ya listo por WhatsApp. Confirmamos disponibilidad y precios al instante, sin comisión de plataforma.",
  },
  {
    question: "¿La casa admite mascotas?",
    answer: "Sí, tus amigos de cuatro patas son bienvenidos. Solo avísanos al reservar.",
  },
  {
    question: "¿Cuál es el horario de check-in?",
    answer: "El check-in es desde las 15h. Coordinamos los detalles de llegada contigo por WhatsApp.",
  },
  {
    question: "¿La casa está cerca de los spots de kite?",
    answer: "Está en el corazón del Preá, frente al KiteLodge y al GKC, a pasos del mar.",
  },
  {
    question: "¿Ayudan con transfer y clases de kite?",
    answer: "Sí. Organizamos transfer desde Fortaleza o Jeri, clases de kite y paseos. Solo pídelo.",
  },
  {
    question: "¿Cuál es la mejor época para ir?",
    answer: "La temporada de viento fuerte va de mediados de año a comienzos del siguiente. En alta temporada, reserva con anticipación.",
  },
];
