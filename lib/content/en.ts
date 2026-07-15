import type { Pillar, Post, FaqItem } from "./types";

export const pillars: Pillar[] = [
  {
    slug: "prea",
    crumb: "Preá",
    h1: "Preá",
    sub: "Everything about Ceará's windiest village, next door to Jericoacoara.",
    heroImage: 1,
    heroImageUrl: "https://upload.wikimedia.org/wikipedia/commons/2/2b/Praia_do_prea_-_cruz_-_ceara.jpg",
    sections: [
      {
        heading: "Why Preá",
        paragraphs: [
          "Preá is a fishing village turned destination for those seeking wind, beach and quiet. It sits in the municipality of Cruz, on Ceará's west coast, right next to Jericoacoara. The open sea and shallow lagoons make it one of the most consistent kitesurf spots in the world, with wind practically guaranteed in season.",
          "Unlike Jeri, Preá has less crowding and more room to breathe. It's the ideal place for those who want to be close to the waves and the wind without giving up comfort and privacy.",
        ],
      },
      {
        heading: "What to do in Preá",
        list: [
          "Kitesurf and wingfoil on the beach and lagoons",
          "Buggy rides across the dunes to Jericoacoara",
          "Sunset on the dune and beachfront bars",
          "Local food with fresh seafood",
        ],
      },
      {
        heading: "Where to stay",
        paragraphs: [
          "Staying inside a high-end gated community, steps from the sea, changes the experience. Casa Terra Ventos is in the heart of Preá, facing KiteLodge and GKC, with three suites, a gourmet area and a private outdoor space.",
        ],
      },
    ],
    related: [
      { type: "pillar", slug: "kitesurf", label: "Preá for kitesurfing" },
      { type: "post", slug: "chegar", label: "How to get to Preá" },
      { type: "post", slug: "fazer", label: "What to do besides kiting" },
      { type: "post", slug: "comer", label: "Where to eat in Preá" },
    ],
  },
  {
    slug: "kitesurf",
    crumb: "Kitesurf",
    h1: "Kitesurf in Preá",
    sub: "The complete guide to Brazil's most consistent kite spot.",
    heroImage: 0,
    heroImageUrl: "https://images.unsplash.com/photo-1578060124065-41f863eb9ebe?auto=format&fit=crop&q=80&w=1440",
    sections: [
      {
        heading: "Why Preá",
        paragraphs: [
          "Preá is a world reference for kitesurfing. The wind blows side-shore and steady, perfect for long rides along the beach, and the nearby lagoons offer shallow, flat water, ideal for those progressing or wanting to drill moves.",
        ],
      },
      {
        heading: "The spots",
        list: [
          "Preá beach: open sea, side-shore wind, plenty of room",
          "Lagoons: flat water for freestyle and first lessons",
          "Downwind: sail from Preá to the neighboring spots",
        ],
      },
      {
        heading: "Wind and season",
        paragraphs: [
          "The strong wind season runs from mid-year through the start of the following year. During that stretch the wind blows nearly every day, making Preá a safe destination for a trip built entirely around sailing. Outside the season the wind is more irregular.",
        ],
      },
      {
        heading: "For every level",
        paragraphs: [
          "With schools right at your door, like KiteLodge and GKC, it's easy to book a lesson, rent gear or hire an instructor. Casa Terra Ventos is the ideal base: you walk out the door and you're already on the water.",
        ],
      },
    ],
    related: [
      { type: "pillar", slug: "prea", label: "About Preá" },
      { type: "post", slug: "epoca", label: "Best wind season" },
      { type: "post", slug: "chegar", label: "How to get to Preá" },
      { type: "post", slug: "jeri", label: "Close to Jericoacoara" },
    ],
  },
];

export const posts: Post[] = [
  {
    slug: "chegar",
    category: "Logistics",
    title: "How to get to Preá",
    excerpt: "From Fortaleza or from Jeri, the step by step to reach the village.",
    image: 2,
    date: "Jun 12, 2026",
    sections: [
      {
        heading: "From Fortaleza",
        paragraphs: [
          "From Fortaleza airport to Preá it's about three to four hours by car. Most of the route is paved road, with the final stretch already close to the village. A private transfer is the most comfortable option, and we help arrange it.",
        ],
      },
      {
        heading: "From Jericoacoara",
        paragraphs: [
          "From Preá to Jeri it's just a few minutes by buggy or 4x4 along the beach and the dunes. That's why many people choose to stay in Preá and visit Jeri on a day trip, with more peace and quiet and better value.",
        ],
      },
      {
        heading: "Quick tips",
        list: [
          "Book your transfer ahead of time during the season",
          "Reserve the buggy tour through the house",
          "Arrive during the day to enjoy the first afternoon of wind",
        ],
      },
    ],
  },
  {
    slug: "epoca",
    category: "Kitesurf",
    title: "Best wind season in Preá",
    excerpt: "When the wind blows strongest and how to plan your kite trip.",
    image: 4,
    date: "Jun 3, 2026",
    sections: [
      {
        heading: "The wind calendar",
        paragraphs: [
          "Preá has wind most of the year, but the strong season is concentrated from mid-year through the start of the following year. During that stretch the trade winds blow steadily, guaranteeing nearly uninterrupted days of sailing.",
        ],
      },
      {
        heading: "High and low season",
        paragraphs: [
          "In high season, houses fill up and it's worth booking ahead. In low season, the wind is more irregular, but Preá is still beautiful for resting, enjoying the lagoons and the sunset. If kiting is the focus, aim for high season.",
          "Want to lock in your dates? Join the season waiting list and we'll let you know as soon as it opens.",
        ],
      },
    ],
  },
  {
    slug: "jeri",
    category: "Destination",
    title: "Close to Jericoacoara: why stay in Preá",
    excerpt: "The quiet of Preá with Jericoacoara just minutes away.",
    image: 3,
    date: "May 25, 2026",
    sections: [
      {
        heading: "Jeri and Preá, side by side",
        paragraphs: [
          "Jericoacoara is one of Brazil's most sought after destinations, and for good reason. But staying in Jeri doesn't always mean the best experience: more crowds, higher prices and less privacy. Preá offers the same dunes, wind and sea scenery, just minutes from Jeri.",
        ],
      },
      {
        heading: "The best of both",
        paragraphs: [
          "Staying in Preá, you have the structure and the wind at your door, and visit Jeri whenever you like on a buggy ride. You come back to a spacious house, with a gourmet area and privacy, away from the crowds.",
        ],
      },
    ],
  },
  {
    slug: "fazer",
    category: "Destination",
    title: "What to do in Preá besides kiting",
    excerpt: "Dunes, lagoons, sunsets and tours for those who don't live on wind alone.",
    image: 1,
    date: "May 14, 2026",
    sections: [
      {
        heading: "Beyond the waves",
        paragraphs: [
          "Preá isn't just about kiting. The dunes make for unforgettable buggy rides, the freshwater lagoons are perfect for relaxing, and sunset on the dune is a must.",
        ],
      },
      {
        heading: "Suggestions",
        list: [
          "Buggy tour to Jericoacoara and Pedra Furada",
          "An afternoon at the lagoons with a hammock in the water",
          "Sunset on the dune with live music",
          "Stand up paddle and kayaking on the lagoons",
        ],
      },
      {
        heading: "",
        paragraphs: ["Book your tours directly through the house, we take care of everything."],
      },
    ],
  },
  {
    slug: "comer",
    category: "Destination",
    title: "Where to eat and drink in Preá",
    excerpt: "Fresh seafood, beachfront bars and the house's own kitchen.",
    image: 0,
    date: "May 2, 2026",
    sections: [
      {
        heading: "Flavors of Preá",
        paragraphs: [
          "The village has a surprising food scene for its size: fresh fish and seafood, international cooking brought in by the kite crowd, and beachfront stalls.",
        ],
      },
      {
        heading: "Tips",
        list: [
          "Fresh seafood straight from the fishermen",
          "Beachfront bars for the late afternoon",
          "International options in the village",
        ],
      },
      {
        heading: "",
        paragraphs: [
          "And when you'd rather stay in, the gourmet area with barbecue and the open kitchen have you covered.",
        ],
      },
    ],
  },
];

export const faq: FaqItem[] = [
  {
    question: "How does booking work?",
    answer:
      "You choose the dates and number of guests and send the ready-made message on WhatsApp. We confirm availability and rates right away, with no platform fee.",
  },
  {
    question: "Does the house allow pets?",
    answer: "Yes, your four-legged friends are welcome. Just let us know when booking.",
  },
  {
    question: "What time is check-in?",
    answer: "Check-in is from 3 PM. We'll sort out arrival details with you on WhatsApp.",
  },
  {
    question: "Is the house close to the kite spots?",
    answer: "It's in the heart of Preá, facing KiteLodge and GKC, steps from the sea.",
  },
  {
    question: "Do you help with transfers and kite lessons?",
    answer: "Yes. We arrange transfers from Fortaleza or Jeri, kite lessons and tours. Just ask.",
  },
  {
    question: "What's the best time to go?",
    answer: "The strong wind season runs from mid-year to the start of the next. In high season, book ahead.",
  },
];
