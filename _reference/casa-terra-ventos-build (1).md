# Casa Terra Ventos — Brief de build (Claude Code)

Site de hospedagem da **Casa Terra Ventos**, no condomínio Villa Conduru, Preá (Cruz, CE). Um projeto Terra Ventos. Objetivo: gerar reservas diretas pelo WhatsApp, com layout no estilo Airbnb e a identidade visual do site-mãe `terraventos.com`. Não é uma página só: é o listing da casa mais páginas-pilar (O Preá, Kitesurf), um blog e FAQ (ver seção 4 e 17).

**Referência visual (fonte da verdade):** o protótipo navegável `casa-terra-ventos-final.html` (entregue junto), que mostra o site completo, todas as páginas, o blog e as funcionalidades das fases seguintes (calendário, cotação, experiências, avaliações, captura de leads). Reproduza o layout, os espaçamentos, os componentes e as microinterações dele. Este MD traz os tokens, a copy e a arquitetura de produção.

> Regra de copy: nunca usar travessão (em-dash) em texto. Sempre WhatsApp deep-link como CTA principal, nunca formulário tradicional.

---

## 1. Stack

- **Next.js** (App Router) + **TypeScript**
- **Tailwind CSS** (tokens no `tailwind.config`)
- **next/font/google** para as fontes
- **next/image** para as fotos
- Deploy **Vercel** (SSG, site estático, sem banco)
- i18n **PT / EN / ES** via rotas `/[locale]` (bom pra SEO, hreflang)

Sem Prisma/DB nesse projeto: é marketing estático. Estado só no client (datas e hóspedes do card de reserva).

---

## 2. Estrutura de pastas

```
app/
  [locale]/
    layout.tsx              # fontes, <html lang>, metadata base, JSON-LD
    page.tsx                # A casa (listing) — página principal
    prea/page.tsx           # pilar: O Preá (destino)
    kitesurf/page.tsx       # pilar: Kitesurf no Preá
    blog/page.tsx           # índice do blog (grid de posts)
    blog/[slug]/page.tsx    # post individual (generateStaticParams)
    faq/page.tsx            # perguntas frequentes (schema FAQ)
  layout.tsx                # redireciona / -> /pt
  globals.css
components/
  Nav.tsx  Footer.tsx  WhatsappFab.tsx  Icon.tsx
  # listing
  ListingHeader.tsx  Gallery.tsx (client)  Summary.tsx  Highlights.tsx
  Amenities.tsx  HostCard.tsx  LocationMap.tsx  ProofStrip.tsx
  BookingCard.tsx           # client: calendário, cotação, hóspedes, WhatsApp
  Experiences.tsx  Reviews.tsx  LeadCapture.tsx (client)
  # conteúdo
  Prose.tsx  Breadcrumb.tsx  HouseCtaCard.tsx  RelatedLinks.tsx
  PostCard.tsx  PostArticle.tsx  FaqAccordion.tsx (client)
lib/
  content/                  # MDX ou JSON dos posts e pilares, por locale
  dictionaries.ts           # copy de UI PT/EN/ES
  whatsapp.ts               # deep-link builder
  i18n.ts                   # locales, getDictionary
middleware.ts               # negocia locale
public/
  photos/  og/              # fotos otimizadas e OpenGraph por locale
```

---

## 3. Tokens de design

Adicionar ao `tailwind.config.ts` em `theme.extend`:

```ts
colors: {
  paper: "#FCFBF9",
  card:  "#FFFFFF",
  ink:   "#171512",
  "ink-soft": "#6A665E",
  sand:  "#BE9E62",
  "sand-soft": "#EEE6D6",
  brandgreen: "#37A24A",
  line:  "#EBE7E0",
  "line-2": "#DED9D0",
  wa:    "#1FA855",
},
borderRadius: { sm: "12px", md: "18px", lg: "28px" },
boxShadow: {
  card: "0 22px 60px -26px rgba(23,21,18,.22)",
  soft: "0 8px 24px -14px rgba(23,21,18,.2)",
  fab:  "0 12px 34px -10px rgba(23,21,18,.5)",
},
```

**Tipografia** (next/font/google):

```ts
import { Hanken_Grotesk, Cormorant_Garamond } from "next/font/google";
export const hanken = Hanken_Grotesk({ subsets: ["latin"], weight: ["400","500","600","700","800"], variable: "--font-ui" });
export const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["300","400","500"], variable: "--font-logo" });
```

- **UI, títulos e corpo:** Hanken Grotesk. Títulos em 800, tracking `-0.02em`.
- **Wordmark "terra ventos":** Cormorant Garamond 400, minúsculo, `letter-spacing: .14em`, com o risquinho de onda em SVG acima.

**Regras visuais herdadas do terraventos.com:**
- Fundo claro e arejado, muito respiro.
- Botão primário: pílula preta (`bg-ink`) com **bolinha verde** (`brandgreen`, com halo) + seta `↗`.
- Acento areia/dourado (`sand`) só em tags e detalhes, com parcimônia.
- Imagens e cards com cantos bem arredondados (`rounded-lg` 28px em imagens grandes, `rounded-md` 18px em cards).
- Sombra suave `shadow-card` no card de reserva.

---

## 4. Páginas e seções

O site é multi-página. A **Nav** e o **Footer** são compartilhados por todas.

- **Nav** (sticky, blur): wordmark + onda / links (A casa, O Preá, Kitesurf, Blog, FAQ) / seletor PT·EN·ES + pílula preta "Reservar". O link ativo ganha borda `sand`.
- **Footer:** wordmark, coluna Navegar (O Preá, Kitesurf, Blog, FAQ), coluna Contato, "Um projeto Terra Ventos".
- **WhatsappFab:** pílula preta "Fale conosco" fixa (bottom-right), em todas as páginas.

### 4.1 A casa (`/[locale]`) — listing, ordem dos blocos
1. **ListingHeader:** H1 "Casa Terra Ventos" + meta (★ 4,88 · avaliações · tag areia · Preá, Cruz · Ceará).
2. **Gallery:** grid 1 grande + 4, botão "Mostrar todas as fotos" abrindo lightbox. Mobile: só a foto grande.
3. **Body grid (2 colunas):**
   - Esquerda: Summary, Highlights (pet / comunicação nota 5 / a passos do mar), descrição, Amenities.
   - Direita: **BookingCard** sticky (`top: 88px`) com **calendário de disponibilidade**, seletor de hóspedes, **cotação estimada** e dois CTAs (WhatsApp + "Reservar e pagar agora"). Ver seções 14 e 15.
4. **Experiences:** grid de 4 (aula de kite, transfer, buggy, downwind), cada uma "sob consulta" com CTA WhatsApp.
5. **Reviews:** nota agregada + cards. Placeholder até importar as reais (ver seção 15b).
6. **HostCard** e **LocationMap** (OpenStreetMap, ver seção 9).
7. **LeadCapture:** faixa escura "avise quando abrir a temporada de vento" (ver seção 16).

Responsivo: abaixo de 980px o grid vira 1 coluna e o BookingCard deixa de ser sticky. Abaixo de 640px, galeria vira foto única, amenities 1 coluna, host centralizado.

### 4.2 O Preá e Kitesurf (`/[locale]/prea`, `/[locale]/kitesurf`) — pilares
Layout de artigo: Breadcrumb, H1, subtítulo, imagem hero arredondada, **Prose** (2 a 4 seções com H2), e coluna lateral sticky com **HouseCtaCard** (empurra pro listing) + **RelatedLinks** (pilar irmão e posts do blog). São páginas fixas, evergreen, que rankeiam e recebem links internos do blog.

### 4.3 Blog (`/[locale]/blog` e `/[locale]/blog/[slug]`)
- **Índice:** hero "Blog do Preá" + grid de **PostCard** (imagem, categoria, título, excerto, data).
- **Post:** Breadcrumb, categoria, H1, meta (data · Terra Ventos), imagem hero, **Prose**, **post-cta** (card da casa), e "Leia também" com 2 posts. `generateStaticParams` a partir do conteúdo.

### 4.4 FAQ (`/[locale]/faq`)
Acordeão de perguntas (client). Cada item vira `Question`/`Answer` no schema FAQPage.

---

## 5. i18n

`lib/i18n.ts`:

```ts
export const locales = ["pt","en","es"] as const;
export const defaultLocale = "pt";
export type Locale = (typeof locales)[number];
export const getDictionary = async (l: Locale) =>
  (await import(`./dictionaries/${l}.json`)).default;
```

- `middleware.ts` negocia o locale a partir do `Accept-Language` e redireciona `/` para `/pt` (ou o preferido).
- Seletor de idioma troca a rota (`/pt`, `/en`, `/es`), preservando a âncora quando possível.
- `layout.tsx` gera `alternates.languages` (hreflang) para os 3 locales.

O dicionário completo (copy validada no protótipo) está na seção 9. Divida em `dictionaries/pt.json`, `en.json`, `es.json`.

---

## 6. WhatsApp (CTA)

Número oficial: **55 85 98557-2807** -> `5585985572807`.

`lib/whatsapp.ts`:

```ts
const WA = "5585985572807";

type Booking = { checkin?: string; checkout?: string; guests: number };

const template: Record<string,(b:Booking)=>string> = {
  pt: (b) => `Olá! Tenho interesse na Casa Terra Ventos, no Preá.\n\nCheck-in: ${b.checkin ?? "a definir"}\nCheckout: ${b.checkout ?? "a definir"}\nHóspedes: ${b.guests}\n\nPoderia confirmar disponibilidade e valores?`,
  en: (b) => `Hi! I'm interested in Casa Terra Ventos, in Preá.\n\nCheck-in: ${b.checkin ?? "to define"}\nCheckout: ${b.checkout ?? "to define"}\nGuests: ${b.guests}\n\nCould you confirm availability and rates?`,
  es: (b) => `¡Hola! Me interesa la Casa Terra Ventos, en Preá.\n\nCheck-in: ${b.checkin ?? "a definir"}\nCheckout: ${b.checkout ?? "a definir"}\nHuéspedes: ${b.guests}\n\n¿Podrías confirmar disponibilidad y precios?`,
};

export const buildWhatsappUrl = (locale:string, b:Booking) =>
  `https://wa.me/${WA}?text=${encodeURIComponent(template[locale](b))}`;
```

- BookingCard (client): inputs de data (formatar para `DD/MM/YYYY`) + select de hóspedes (1 a 6, default 6) -> `window.open(buildWhatsappUrl(...), "_blank")`.
- Nav "Reservar" e Fab "Fale conosco" também abrem o WhatsApp (mensagem genérica, sem datas).
- Considerar `NEXT_PUBLIC_WHATSAPP_NUMBER` em env pra facilitar troca.

---

## 7. Card de reserva

Sem preço fixo (modelo de reserva direta). Topo do card: "Consulte valores" + mini nota (★ 4,88 · 33). Caixa de datas com borda unindo check-in | checkout e hóspedes embaixo (mesmo desenho do protótipo). Botão preto full-width "Reservar pelo WhatsApp". Rodapé do card com selo de confiança (ícone escudo + "Reserva direta e segura pelo WhatsApp oficial").

---

## 8. Fotos e assets

No protótipo as fotos vêm do CDN do Airbnb (`a0.muscache.com`). Para produção:

- **Recomendado:** baixar as fotos, otimizar e servir de `public/photos/` via `next/image`. Evita dependência do CDN de terceiros e melhora performance/SEO.
- **Provisório:** se mantiver o CDN, adicionar em `next.config`:

```ts
images: { remotePatterns: [{ protocol: "https", hostname: "a0.muscache.com" }] }
```

IDs das 5 fotos atuais (Hosting-1613864657831968386):
`689364ed-bbed-49dd-8019-6d38d6c64794` (capa), `9045f7d9-4253-42aa-b32f-154a5dfb1fa6`, `a0ad9c78-2b7a-43c4-a6f1-93126c4b95aa`, `f70c5703-ba14-43dc-82a5-3ca4094c0612`, `e70b6dab-8dcc-474e-973f-fbdb837e9c8c`. Avatar do host: `user/User/original/de465725-7b23-4c60-905f-b13ec15fa110`.

Pendências de conteúdo (deixar placeholders prontos): banco de fotos ampliado (fachada, pôr do sol, área gourmet) e reviews reais exportadas do Airbnb.

---

## 9. Mapa

Provisório: iframe do OpenStreetMap centrado no Preá.

```
https://www.openstreetmap.org/export/embed.html?bbox=-40.545,-2.930,-40.470,-2.882&layer=mapnik&marker=-2.906,-40.507
```

Container `rounded-md`, altura ~340px, `filter: grayscale(.2)`. Upgrade futuro: Google Maps Embed com pin exato do condomínio.

---

## 10. SEO

- `metadata` por locale (title, description, canonical, `alternates.languages` hreflang).
- OpenGraph + Twitter card com OG por idioma em `public/og/`.
- **JSON-LD** `LodgingBusiness` (ou `VacationRental`): nome, endereço (Preá, Cruz, CE), `aggregateRating` (4.88 / 33), amenities (`amenityFeature`), `numberOfRooms` 3, `occupancy` 6, `petsAllowed` true, `latitude/longitude`. Injetar via `<script type="application/ld+json">` no layout.
- `sitemap.ts` e `robots.ts` cobrindo os 3 locales.
- `lang` correto no `<html>` por rota.

---

## 11. Qualidade (quality floor)

- Responsivo até mobile (breakpoints 980 / 640).
- Foco de teclado visível, `aria-label` nos ícones, lightbox fecha no ESC e no clique fora.
- `prefers-reduced-motion` respeitado.
- Lighthouse alvo: 95+ em Performance e SEO.
- Sem travessão em nenhum texto (PT/EN/ES).

---

## 12. Checklist de entrega

- [ ] Projeto Next.js + Tailwind + tokens da seção 3
- [ ] Rotas `/pt` `/en` `/es` + middleware + hreflang
- [ ] Listing completo (seção 4.1), fiel ao protótipo final
- [ ] Páginas-pilar O Preá e Kitesurf (seção 4.2)
- [ ] Blog: índice + posts + `generateStaticParams` (seção 4.3)
- [ ] FAQ com acordeão e schema (seção 4.4)
- [ ] BookingCard (calendário + cotação) e Fab disparando o WhatsApp localizado
- [ ] `next/image` (assets locais ou remotePattern do muscache)
- [ ] JSON-LD + metadata + OG por locale (Article/BlogPosting nos posts)
- [ ] Deploy Vercel + domínio
- [ ] Channel manager conectado (disponibilidade sincronizada)
- [ ] Cotação instantânea no BookingCard
- [ ] GA4 + Search Console + Meta Pixel + conversão no "Reservar"
- [ ] Captura de leads (temporada de vento) + consent LGPD
- [ ] Pilares + blog (incluindo ângulo Jeri) nos 3 locales
- [ ] Google Business Profile + reviews reais importadas

---

## 13. Roadmap: agregar reservas e rankear

Três fases. A Fase 1 é o que o protótipo já cobre. As Fases 2 e 3 são o que transforma a landing em motor de reservas e faz ela aparecer no Google.

**Fase 1 — Fundação (já no protótipo)**
Landing single-listing, identidade Terra Ventos, PT/EN/ES, galeria com lightbox, comodidades, host, mapa, WhatsApp com mensagem pré-preenchida, SEO base (metadata, hreflang, JSON-LD LodgingBusiness).

**Fase 2 — Reservas (conversão)**
- Motor de disponibilidade via channel manager (seção 14)
- Cotação instantânea e pagamento opcional (seção 15)
- Reviews reais importadas, política de cancelamento e regras da casa
- Tracking, captura de leads e remarketing (seção 16)
- Upsell: aula de kite (KiteLodge/GKC), transfer, buggy, downwind

**Fase 3 — Descoberta (SEO)**
- Hub de conteúdo multilíngue e ângulo Jericoacoara (seção 17)
- Google Business Profile, TripAdvisor, reviews no Google
- Google Vacation Rentals / Google Hotels (via channel manager)
- Dados estruturados FAQ/Review/Breadcrumb e backlinks

---

## 14. Motor de reservas e channel manager

- Escolher um channel manager: **Hospitable**, **Lodgify** ou **Smoobu**. Sincroniza o calendário entre Airbnb, Booking e o site direto, evita overbooking e protege a comissão do direto (reserva direta não paga taxa de OTA).
- Integrar via **API** (não só widget) pra manter o visual próprio: consultar disponibilidade e diária por range de datas.
- Criar route handler `app/api/availability/route.ts` (server-side, key em env) que devolve dias bloqueados e preços. O BookingCard (client) consome via fetch e pinta o calendário.
- Env: `CHANNEL_API_KEY`, `PROPERTY_ID`.
- Fallback obrigatório: se a API cair, manter o fluxo WhatsApp puro. Nunca quebrar a reserva.

---

## 15. Cotação instantânea e pagamento

- **Cotação:** com datas + hóspedes, calcular noites x diária (do channel manager) + taxa de limpeza e mostrar uma estimativa antes do WhatsApp. O deep-link passa a incluir o valor estimado na mensagem.
- **Pagamento direto (opcional, alto impacto):** Stripe (cartão internacional, ótimo pro público estrangeiro de kite) + Pix (Mercado Pago ou Stripe BR) pro público nacional. Checkout gera confirmação instantânea.
- **Fluxo híbrido:** dois CTAs, "Reservar pelo WhatsApp" (conversa) e "Reservar e pagar agora" (checkout). O segundo atrás de feature flag até o channel manager estar ligado.
- O WhatsApp continua sendo o CTA padrão. Formulário nunca é CTA primário.

---

## 16. Tracking e captura de leads

- GA4 + Google Search Console + Meta Pixel. Marcar clique em "Reservar" (WhatsApp e checkout) como conversão.
- Eventos: `view_listing`, `open_gallery`, `select_dates`, `click_whatsapp`, `begin_checkout`, `purchase`.
- **Captura:** bloco "avise quando abrir a temporada de vento" (e-mail ou WhatsApp), salvo em planilha/CRM via n8n. Alimenta o remarketing.
- Banner de consentimento simples (LGPD) antes de carregar os pixels.

---

## 17. Conteúdo e SEO de descoberta (pilares + blog)

Uma página só quase não rankeia. A arquitetura é: **duas páginas-pilar evergreen** (Preá e Kitesurf) que seguram os termos principais, mais um **blog** que cresce com o tempo, capta buscas de cauda longa e alimenta os pilares com links internos. Tudo em PT/EN/ES sob `/[locale]`.

```
/[locale]                    -> a casa (listing)
/[locale]/prea               -> PILAR: O Preá (destino, o que fazer, onde ficar)
/[locale]/kitesurf           -> PILAR: Kitesurf no Preá (spots, vento, escolas, níveis)
/[locale]/blog               -> índice do blog
/[locale]/blog/[slug]        -> posts
/[locale]/faq                -> perguntas frequentes (schema FAQ)
```

**Posts iniciais do blog** (`/blog/[slug]`), cada um com H1 de intenção, foto própria, link pro listing e CTA de WhatsApp:
- `como-chegar-no-prea` (logística, de Fortaleza e de Jeri)
- `melhor-epoca-de-vento-no-prea` (kitesurf, sazonalidade, alimenta a lista de espera)
- `perto-de-jericoacoara` (ângulo Jeri, alto volume de busca)
- `o-que-fazer-no-prea` (destino, buggy, lagoas, pôr do sol)
- `onde-comer-e-beber-no-prea` (destino, gastronomia)

**Por que blog em vez de páginas soltas:** os pilares são estáveis e concentram autoridade; o blog é o motor que publica continuamente, pega dúvidas específicas e distribui links pros pilares e pro listing. Escala sem inchar a navegação.

- **Ângulo Jeri:** muita gente busca Jericoacoara e o Preá fica a poucos minutos. O post dedicado captura esse volume e joga pro funil.
- Slugs traduzidos por locale. `generateStaticParams` cobre os posts de cada idioma. Conteúdo em `lib/content/` (MDX ou JSON) por locale.
- Dados estruturados: `FAQPage` na FAQ, `Review`/`AggregateRating` no listing, `Article`/`BlogPosting` nos posts, `BreadcrumbList` em pilares, posts e FAQ.
- Cada pilar e post: coluna lateral com card da casa (CTA pro listing) e RelatedLinks (pilar irmão + posts).
- Backlinks: KiteLodge, GKC, terraventos.com, Explore Tripz.
- Google Business Profile da casa, presença no TripAdvisor e pedir reviews no Google (ranqueamento local e mapa).
- Entrar no Google Vacation Rentals/Hotels via channel manager quando disponível.

---

## 18. Dicionário de copy (PT / EN / ES)

Chaves iguais às do protótipo. Colar em `dictionaries/{locale}.json`.

### PT
```
reservar: Reservar
nav: A casa | O Preá | Kitesurf | Blog | FAQ
meta: 33 avaliações · Anfitrião destaque · Preá, Cruz · Ceará, Brasil
seeAll: Mostrar todas as fotos
sumTitle: Casa inteira em condomínio de alto padrão
sumFacts: 6 hóspedes · 3 quartos · 3 camas · 3 banheiros · 153 m²
highlights:
  - Pets são bem-vindos / Leve seus amigos de quatro patas com você.
  - Comunicação nota 5 / Hóspedes recentes deram 5 estrelas ao Bernardo pela comunicação.
  - A passos do mar / Em frente ao KiteLodge e ao GKC, no coração do Preá.
desc: Linda casa em condomínio de alto padrão no coração do Preá, com arquitetura moderna, atmosfera leve e móveis em madeira Muiracatiara. Praia, lagoas, vento e paz. São 153 m² com 3 quartos, suíte master com varanda, cozinha integrada, área gourmet com churrasqueira e espaço externo privativo para relaxar após o kite ou curtir o pôr do sol. Ideal para famílias, amigos e kitesurfistas que buscam conforto, localização e estilo.
amenTitle: O que esse lugar oferece
amenities: Acesso à praia | Suíte master com varanda | Cozinha integrada | Área gourmet com churrasqueira | Espaço externo privativo | Wi-Fi rápido | Espaço de trabalho | Estacionamento gratuito | Pet friendly | Check-in a partir das 15h
hostTitle: Conheça seu anfitrião
hostBio: Nascido no Reino Unido, criado no Brasil. Empreendedor apaixonado por pessoas, natureza e kitesurf. Junto com a coanfitriã Gabriela, cuida de cada detalhe da sua estadia.
hostBadge: Responde em até 1 hora
locTitle: Onde você vai estar
locNote: Preá, Cruz · Ceará. Dentro do condomínio Villa Conduru, a poucos passos do mar e em frente ao KiteLodge e ao GKC. Um dos points de kitesurf mais consistentes do mundo.
booking: Consulte valores | Check-in | Checkout | Hóspedes | Reservar pelo WhatsApp | Confirmação direta com o anfitrião. Sem taxas de plataforma. | Reserva direta e segura pelo WhatsApp oficial.
proof: 10+ anos de curadoria no litoral do Ceará / Comunicação avaliada com 5 estrelas
footAbout: Curadoria de imóveis de luxo e hospedagem exclusiva no litoral do Ceará. Preá, Tatajuba e Bitupitá.
footProject: Um projeto Terra Ventos
fale: Fale conosco
```

### EN
```
reservar: Book
nav: The house | Preá | Kitesurf | Blog | FAQ
meta: 33 reviews · Standout host · Preá, Cruz · Ceará, Brazil
seeAll: Show all photos
sumTitle: Entire house in a high-end gated community
sumFacts: 6 guests · 3 bedrooms · 3 beds · 3 baths · 153 m²
highlights:
  - Pets welcome / Bring your four-legged friends along.
  - 5-star communication / Recent guests rated Bernardo 5 stars for communication.
  - Steps from the sea / Facing KiteLodge and GKC, in the heart of Preá.
desc: Beautiful house in a high-end gated community in the heart of Preá, with modern architecture, a light atmosphere and Muiracatiara wood furniture. Beach, lagoons, wind and peace. 153 m² with 3 bedrooms, a master suite with balcony, open kitchen, gourmet area with barbecue and a private outdoor space to relax after the kite or enjoy the sunset. Ideal for families, friends and kitesurfers looking for comfort, location and style.
amenTitle: What this place offers
amenities: Beach access | Master suite with balcony | Open kitchen | Gourmet area with barbecue | Private outdoor space | Fast Wi-Fi | Dedicated workspace | Free parking | Pet friendly | Check-in from 3 PM
hostTitle: Meet your host
hostBio: Born in the UK, raised in Brazil. An entrepreneur in love with people, nature and kitesurfing. Together with co-host Gabriela, he looks after every detail of your stay.
hostBadge: Replies within 1 hour
locTitle: Where you'll be
locNote: Preá, Cruz · Ceará. Inside the Villa Conduru community, steps from the sea and facing KiteLodge and GKC. One of the most consistent kitesurf spots in the world.
booking: Check rates | Check-in | Checkout | Guests | Book on WhatsApp | Direct confirmation with the host. No platform fees. | Direct, secure booking on the official WhatsApp.
proof: 10+ years of curation on the Ceará coast / Communication rated 5 stars
footAbout: Curation of luxury real estate and exclusive stays on the Ceará coast. Preá, Tatajuba and Bitupitá.
footProject: A Terra Ventos project
fale: Chat with us
```

### ES
```
reservar: Reservar
nav: La casa | Preá | Kitesurf | Blog | FAQ
meta: 33 reseñas · Anfitrión destacado · Preá, Cruz · Ceará, Brasil
seeAll: Mostrar todas las fotos
sumTitle: Casa entera en condominio de alto nivel
sumFacts: 6 huéspedes · 3 habitaciones · 3 camas · 3 baños · 153 m²
highlights:
  - Se admiten mascotas / Trae a tus amigos de cuatro patas.
  - Comunicación de 5 estrellas / Huéspedes recientes dieron 5 estrellas a Bernardo por la comunicación.
  - A pasos del mar / Frente al KiteLodge y al GKC, en el corazón de Preá.
desc: Hermosa casa en condominio de alto nivel en el corazón de Preá, con arquitectura moderna, atmósfera ligera y muebles en madera Muiracatiara. Playa, lagunas, viento y paz. 153 m² con 3 habitaciones, suite máster con balcón, cocina integrada, zona gourmet con parrilla y un espacio exterior privado para relajarse tras el kite o disfrutar del atardecer. Ideal para familias, amigos y kitesurfistas que buscan confort, ubicación y estilo.
amenTitle: Lo que ofrece este lugar
amenities: Acceso a la playa | Suite máster con balcón | Cocina integrada | Zona gourmet con parrilla | Espacio exterior privado | Wi-Fi rápido | Espacio de trabajo | Aparcamiento gratuito | Se admiten mascotas | Check-in desde las 15h
hostTitle: Conoce a tu anfitrión
hostBio: Nacido en Reino Unido, criado en Brasil. Emprendedor apasionado por las personas, la naturaleza y el kitesurf. Junto a la coanfitriona Gabriela, cuida cada detalle de tu estadía.
hostBadge: Responde en menos de 1 hora
locTitle: Dónde estarás
locNote: Preá, Cruz · Ceará. Dentro del condominio Villa Conduru, a pasos del mar y frente al KiteLodge y al GKC. Uno de los spots de kitesurf más consistentes del mundo.
booking: Consultar precios | Check-in | Checkout | Huéspedes | Reservar por WhatsApp | Confirmación directa con el anfitrión. Sin comisiones de plataforma. | Reserva directa y segura por el WhatsApp oficial.
proof: 10+ años de curaduría en el litoral de Ceará / Comunicación valorada con 5 estrellas
footAbout: Curaduría de inmuebles de lujo y hospedaje exclusivo en el litoral de Ceará. Preá, Tatajuba y Bitupitá.
footProject: Un proyecto Terra Ventos
fale: Habla con nosotros
```

---

Construir seguindo o protótipo `casa-terra-ventos-final.html` como referência de pixel (site completo, todas as páginas e o blog). Qualquer conteúdo que faltar (fotos extras, reviews reais), deixar componente pronto com placeholder.
