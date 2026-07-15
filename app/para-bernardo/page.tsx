
import React from 'react';

export default function ParaBernardo() {
  return (
    <html lang="pt">
      <body>
      <style dangerouslySetInnerHTML={{ __html: `
  :root{
    --paper:#FCFBF9;--card:#FFFFFF;--ink:#171512;--ink-soft:#6A665E;
    --sand:#BE9E62;--sand-soft:#EEE6D6;--green:#37A24A;
    --line:#EBE7E0;--line-2:#DED9D0;
    --r-lg:28px;--r-md:18px;
    --shadow:0 22px 60px -26px rgba(23,21,18,.22);--shadow-sm:0 8px 24px -14px rgba(23,21,18,.16);
  }
  *{box-sizing:border-box;margin:0;padding:0}
  html{scroll-behavior:smooth}
  body{background:var(--paper);color:var(--ink);font-family:"Hanken Grotesk",system-ui,sans-serif;font-size:16px;line-height:1.65;-webkit-font-smoothing:antialiased}
  h1,h2,h3,h4{font-weight:800;line-height:1.08;letter-spacing:-.02em}
  a{color:inherit;text-decoration:none}
  img{display:block;width:100%;height:100%;object-fit:cover}
  .wrap{max-width:1080px;margin:0 auto;padding:0 30px}
  .serif{font-family:"Cormorant Garamond",serif}
  .eyebrow{font-size:.72rem;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:var(--sand)}
  svg.ic{width:20px;height:20px;fill:none;stroke:currentColor;strokeWidth:1.7;strokeLinecap:round;strokeLinejoin:round}

  /* top bar */
  .bar{position:sticky;top:0;z-index:40;background:rgba(252,251,249,.9);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
  .bar-in{max-width:1080px;margin:0 auto;padding:13px 30px;display:flex;align-items:center;justify-content:space-between;gap:16px}
  .logo{display:flex;flex-direction:column;line-height:1}
  .logo .wave{width:40px;height:11px;stroke:var(--ink);fill:none;strokeWidth:2.4;strokeLinecap:round;margin-bottom:4px}
  .logo .name{font-family:"Cormorant Garamond",serif;font-size:1.2rem;letter-spacing:.13em;text-transform:lowercase}
  .bar-nav{display:flex;gap:22px;font-size:.85rem;font-weight:600;color:var(--ink-soft)}
  .bar-nav a:hover{color:var(--ink)}

  /* hero */
  .hero{padding:60px 0 20px}
  .hero .eyebrow{margin-bottom:16px}
  .hero h1{font-size:clamp(2.4rem,6vw,4rem);max-width:15ch}
  .hero .sub{font-size:1.2rem;color:var(--ink-soft);max-width:52ch;margin-top:18px}
  .hero .prep{margin-top:26px;display:inline-flex;align-items:center;gap:10px;font-size:.92rem;font-weight:600;color:var(--ink-soft)}
  .hero .prep .dot{width:9px;height:9px;border-radius:50%;background:var(--green)}
  .hero-band{margin-top:36px;height:300px;border-radius:var(--r-lg);overflow:hidden;display:grid;grid-template-columns:2fr 1fr 1fr;gap:8px;background:var(--line)}
  .hero-band figure{overflow:hidden;background:var(--sand-soft)}

  section{padding:52px 0}
  .sec-head{margin-bottom:30px;max-width:60ch}
  .sec-head h2{font-size:clamp(1.7rem,3.6vw,2.5rem);margin:8px 0 8px}
  .sec-head p{color:var(--ink-soft)}

  .index{display:flex;flex-wrap:wrap;gap:10px;margin-top:8px}
  .index a{font-size:.86rem;font-weight:700;padding:8px 16px;border-radius:999px;background:var(--card);border:1px solid var(--line);box-shadow:var(--shadow-sm)}
  .index a:hover{border-color:var(--sand)}

  /* page blocks */
  .pageblock{background:var(--card);border:1px solid var(--line);border-radius:var(--r-md);box-shadow:var(--shadow-sm);padding:30px;margin-bottom:18px;display:grid;grid-template-columns:210px 1fr;gap:30px;align-items:start}
  .pageblock .side .kicker{font-size:.68rem;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--sand);margin-bottom:6px}
  .pageblock .side h3{font-size:1.5rem;margin-bottom:8px}
  .pageblock .side .role{font-size:.86rem;color:var(--ink-soft)}
  .pageblock ul{list-style:none;display:grid;grid-template-columns:1fr 1fr;gap:10px 22px}
  .pageblock li{display:flex;gap:10px;align-items:flex-start;font-size:.94rem}
  .pageblock li .ck{color:var(--green);flex:none;margin-top:3px}
  .posts-inline{grid-column:1/-1;margin-top:6px;display:flex;flex-wrap:wrap;gap:8px}
  .posts-inline span{font-size:.8rem;font-weight:600;background:var(--sand-soft);color:#8a6d2f;padding:6px 12px;border-radius:999px}

  /* feature grid */
  .feat-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
  .feat{background:var(--card);border:1px solid var(--line);border-radius:var(--r-md);padding:22px;box-shadow:var(--shadow-sm)}
  .feat .ic-wrap{width:40px;height:40px;border-radius:11px;background:var(--sand-soft);display:grid;place-items:center;margin-bottom:14px;color:#8a6d2f}
  .feat h4{font-size:1rem;margin-bottom:5px}
  .feat p{font-size:.86rem;color:var(--ink-soft)}
  .feat .soon{font-size:.64rem;font-weight:800;text-transform:uppercase;letter-spacing:.06em;color:#8a6d2f;background:var(--sand-soft);padding:3px 8px;border-radius:6px;display:inline-block;margin-top:8px}

  /* flow */
  .flow{background:var(--card);border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
  .steps{display:grid;grid-template-columns:repeat(6,1fr);margin-top:8px}
  .step{position:relative;padding-right:14px}
  .step:not(:last-child)::after{content:"";position:absolute;top:18px;left:40px;right:6px;height:2px;background:repeating-linear-gradient(90deg,var(--line-2) 0 6px,transparent 6px 12px)}
  .step .dot{width:38px;height:38px;border-radius:50%;background:var(--ink);color:#fff;display:grid;place-items:center;font-weight:800;position:relative;z-index:1}
  .step h4{font-size:.98rem;margin:14px 0 5px}
  .step p{font-size:.83rem;color:var(--ink-soft)}

  /* google grid */
  .g-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
  .gcard{background:var(--card);border:1px solid var(--line);border-radius:var(--r-md);padding:22px;box-shadow:var(--shadow-sm)}
  .gcard h4{font-size:1.02rem;margin-bottom:6px;display:flex;align-items:center;gap:9px}
  .gcard h4 .d{width:8px;height:8px;border-radius:50%;background:var(--sand);flex:none}
  .gcard p{font-size:.88rem;color:var(--ink-soft)}

  /* phases */
  .ph-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
  .ph{border:1px solid var(--line);border-radius:var(--r-md);padding:24px;background:var(--card);box-shadow:var(--shadow-sm)}
  .ph.a{border-top:4px solid var(--green)}.ph.b{border-top:4px solid var(--sand)}.ph.c{border-top:4px solid #8b78c4}
  .ph .n{font-size:.7rem;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--ink-soft)}
  .ph h3{font-size:1.3rem;margin:6px 0 4px}
  .ph .goal{font-size:.86rem;color:var(--ink-soft);margin-bottom:14px}
  .ph ul{list-style:none;display:flex;flex-direction:column;gap:8px}
  .ph li{font-size:.9rem;display:flex;gap:9px}
  .ph li::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--sand);margin-top:8px;flex:none}
  .ph.a li::before{background:var(--green)}.ph.c li::before{background:#8b78c4}

  /* measure */
  .measure{background:var(--sand-soft);border-radius:var(--r-lg);padding:34px 40px;display:flex;gap:30px;flex-wrap:wrap;align-items:center}
  .measure h3{font-size:1.4rem;max-width:16ch}
  .measure .mm{display:flex;gap:28px;flex-wrap:wrap}
  .measure .mm b{display:block;font-size:1rem}
  .measure .mm span{font-size:.82rem;color:var(--ink-soft)}

  /* next steps dark */
  .next{background:var(--ink);color:var(--paper);border-radius:var(--r-lg);padding:48px}
  .next .eyebrow{color:var(--sand)}
  .next h2{font-size:clamp(1.7rem,3.6vw,2.4rem);margin:10px 0 26px}
  .next-grid{display:grid;grid-template-columns:1fr 1fr;gap:22px 34px}
  .ns{display:flex;gap:14px;align-items:flex-start}
  .ns .dot{width:12px;height:12px;border-radius:50%;background:var(--green);flex:none;margin-top:6px}
  .ns b{font-size:1.05rem}
  .ns p{font-size:.9rem;color:#CFC9BE;margin-top:2px}

  footer{padding:44px 0;text-align:center;color:var(--ink-soft)}
  footer .logo{align-items:center;display:inline-flex;margin-bottom:14px}
  footer .contact{font-size:.9rem;font-weight:500}
  footer .contact a:hover{color:var(--sand)}

  @media(max-width:900px){
    .bar-nav{display:none}
    .pageblock{grid-template-columns:1fr;gap:18px}
    .pageblock ul{grid-template-columns:1fr}
    .feat-grid{grid-template-columns:1fr 1fr}
    .steps{grid-template-columns:1fr 1fr 1fr}
    .step:not(:last-child)::after{display:none}
    .g-grid,.ph-grid{grid-template-columns:1fr}
    .next-grid{grid-template-columns:1fr}
    .hero-band{grid-template-columns:1fr 1fr;height:auto;grid-auto-rows:140px}
  }
  @media(max-width:560px){.wrap,.bar-in{padding-left:20px;padding-right:20px}.feat-grid,.steps{grid-template-columns:1fr}.next{padding:32px}}
` }} />
      

<div className="bar">
  <div className="bar-in">
    <a className="logo" href="#top"><svg className="wave" viewBox="0 0 44 12"><path d="M2 8c4-8 8 0 12-4s8 8 12 0 8-8 12-4"/></svg><span className="name">terra ventos</span></a>
    <div className="bar-nav">
      <a href="#paginas">Páginas</a><a href="#func">Funcionalidades</a><a href="#google">Google</a><a href="#fases">Fases</a><a href="#passos">Próximos passos</a>
    </div>
  </div>
</div>

<div className="wrap" id="top">
  
  <div className="hero">
    <p className="eyebrow">Proposta de site · Hospedagem</p>
    <h1>Tudo que o seu site vai conter</h1>
    <p className="sub">Um panorama completo da Casa Terra Ventos: as páginas, as funcionalidades e como o site vai trazer reservas diretas, sem taxas de plataforma.</p>
    <span className="prep"><span className="dot"></span> Preparado para Bernardo · Villa Conduru, Preá · Ceará</span>
    <div className="hero-band">
      <figure><img src="https://a0.muscache.com/im/pictures/hosting/Hosting-1613864657831968386/original/689364ed-bbed-49dd-8019-6d38d6c64794.jpeg?im_w=1200" /></figure>
      <figure><img src="https://a0.muscache.com/im/pictures/hosting/Hosting-1613864657831968386/original/9045f7d9-4253-42aa-b32f-154a5dfb1fa6.jpeg?im_w=720" /></figure>
      <figure><img src="https://a0.muscache.com/im/pictures/hosting/Hosting-1613864657831968386/original/a0ad9c78-2b7a-43c4-a6f1-93126c4b95aa.jpeg?im_w=720" /></figure>
    </div>
  </div>

  
  <section id="paginas">
    <div className="sec-head">
      <p className="eyebrow">As páginas do site</p>
      <h2>Cinco páginas que trabalham juntas</h2>
      <p>A página da casa converte. As páginas de conteúdo atraem quem procura o Preá no Google e levam o visitante direto pra reserva.</p>
      <div className="index">
        <a href="#p-casa">A casa</a><a href="#p-prea">O Preá</a><a href="#p-kite">Kitesurf</a><a href="#p-blog">Blog</a><a href="#p-faq">FAQ</a>
      </div>
    </div>

    <div className="pageblock" id="p-casa">
      <div className="side"><div className="kicker">Página principal</div><h3>A casa</h3><p className="role">Onde o visitante vira hóspede.</p></div>
      <ul>
        <li><svg className="ic ck"><path d="M20 6L9 17l-5-5"/></svg>Galeria de fotos em destaque</li>
        <li><svg className="ic ck"><path d="M20 6L9 17l-5-5"/></svg>Nota, avaliações e localização</li>
        <li><svg className="ic ck"><path d="M20 6L9 17l-5-5"/></svg>Card de reserva com calendário</li>
        <li><svg className="ic ck"><path d="M20 6L9 17l-5-5"/></svg>Cotação estimada na hora</li>
        <li><svg className="ic ck"><path d="M20 6L9 17l-5-5"/></svg>Descrição e comodidades</li>
        <li><svg className="ic ck"><path d="M20 6L9 17l-5-5"/></svg>Experiências (kite, transfer, buggy)</li>
        <li><svg className="ic ck"><path d="M20 6L9 17l-5-5"/></svg>Avaliações dos hóspedes</li>
        <li><svg className="ic ck"><path d="M20 6L9 17l-5-5"/></svg>Bloco do anfitrião e mapa</li>
      </ul>
    </div>

    <div className="pageblock" id="p-prea">
      <div className="side"><div className="kicker">Página fixa · pilar</div><h3>O Preá</h3><p className="role">Atrai quem busca o destino.</p></div>
      <ul>
        <li><svg className="ic ck"><path d="M20 6L9 17l-5-5"/></svg>Por que vir ao Preá</li>
        <li><svg className="ic ck"><path d="M20 6L9 17l-5-5"/></svg>O que fazer na vila e nas dunas</li>
        <li><svg className="ic ck"><path d="M20 6L9 17l-5-5"/></svg>Onde se hospedar (leva à casa)</li>
        <li><svg className="ic ck"><path d="M20 6L9 17l-5-5"/></svg>Links para os guias do blog</li>
      </ul>
    </div>

    <div className="pageblock" id="p-kite">
      <div className="side"><div className="kicker">Página fixa · pilar</div><h3>Kitesurf</h3><p className="role">Fala com o público de kite, do Brasil e do mundo.</p></div>
      <ul>
        <li><svg className="ic ck"><path d="M20 6L9 17l-5-5"/></svg>Os spots do Preá e das lagoas</li>
        <li><svg className="ic ck"><path d="M20 6L9 17l-5-5"/></svg>Vento e temporada</li>
        <li><svg className="ic ck"><path d="M20 6L9 17l-5-5"/></svg>Escolas na porta (KiteLodge, GKC)</li>
        <li><svg className="ic ck"><path d="M20 6L9 17l-5-5"/></svg>Para todos os níveis</li>
      </ul>
    </div>

    <div className="pageblock" id="p-blog">
      <div className="side"><div className="kicker">Conteúdo que cresce</div><h3>Blog</h3><p className="role">Guias que trazem visitas do Google todo mês.</p></div>
      <ul>
        <li><svg className="ic ck"><path d="M20 6L9 17l-5-5"/></svg>Artigos sobre o Preá e o kite</li>
        <li><svg className="ic ck"><path d="M20 6L9 17l-5-5"/></svg>Cada post puxa pra reserva da casa</li>
      </ul>
      <div className="posts-inline">
        <span>Como chegar no Preá</span><span>Melhor época de vento</span><span>Perto de Jericoacoara</span><span>O que fazer além do kite</span><span>Onde comer e beber</span>
      </div>
    </div>

    <div className="pageblock" id="p-faq">
      <div className="side"><div className="kicker">Confiança</div><h3>FAQ</h3><p className="role">Tira dúvidas que travam a reserva.</p></div>
      <ul>
        <li><svg className="ic ck"><path d="M20 6L9 17l-5-5"/></svg>Reserva, check-in, pets, pagamento</li>
        <li><svg className="ic ck"><path d="M20 6L9 17l-5-5"/></svg>Ajuda a casa a aparecer mais no Google</li>
      </ul>
    </div>
  </section>

  
  <section id="func">
    <div className="sec-head">
      <p className="eyebrow">Funcionalidades</p>
      <h2>O que o site faz por você</h2>
    </div>
    <div className="feat-grid">
      <div className="feat"><div className="ic-wrap"><svg className="ic"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg></div><h4>Trilíngue</h4><p>Português, inglês e espanhol no mesmo site, em um clique.</p></div>
      <div className="feat"><div className="ic-wrap"><svg className="ic"><path d="M16 3C9 3 4 8 4 15l-1 6 6-1c2 1 4 1 5 1 7 0 8-6 8-9S23 3 16 3z"/></svg></div><h4>Reserva por WhatsApp</h4><p>Datas e hóspedes viram uma mensagem pronta pra você. Sem taxa.</p></div>
      <div className="feat"><div className="ic-wrap"><svg className="ic"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/></svg></div><h4>Calendário e cotação</h4><p>O hóspede vê disponibilidade e uma estimativa antes de falar.</p><span className="soon">Fase 2</span></div>
      <div className="feat"><div className="ic-wrap"><svg className="ic"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18"/></svg></div><h4>Pagamento direto</h4><p>Opção de Pix e cartão com confirmação na hora.</p><span className="soon">Fase 2</span></div>
      <div className="feat"><div className="ic-wrap"><svg className="ic"><path d="M4 15l4-8 4 5 3-4 5 7z"/><path d="M2 19h20"/></svg></div><h4>Experiências</h4><p>Aula de kite, transfer e passeios. Aumenta o ticket.</p></div>
      <div className="feat"><div className="ic-wrap"><svg className="ic"><path d="M12 3l2.5 5 5.5.8-4 4 1 5.5L12 20l-5 2.3 1-5.5-4-4 5.5-.8z"/></svg></div><h4>Avaliações reais</h4><p>As reviews do Airbnb aparecem no site, gerando confiança.</p></div>
      <div className="feat"><div className="ic-wrap"><svg className="ic"><path d="M4 4h16v12H4zM4 8h16M8 20h8"/></svg></div><h4>Captura de contatos</h4><p>Lista de espera da temporada de vento pra reimpactar depois.</p></div>
      <div className="feat"><div className="ic-wrap"><svg className="ic"><path d="M12 21s-7-4.5-7-10a7 7 0 0114 0c0 5.5-7 10-7 10z"/><circle cx="12" cy="11" r="2.5"/></svg></div><h4>Contato sempre à mão</h4><p>Botão flutuante de WhatsApp em todas as páginas.</p></div>
    </div>
  </section>

  
  <section id="fluxo" className="flow" style={{"margin":"0 -30px","paddingLeft":"30px","paddingRight":"30px","borderRadius":"var(--r-lg)"}}>
    <div style={{"maxWidth":"1020px","margin":"0 auto"}}>
      <div className="sec-head"><p className="eyebrow">O caminho do hóspede</p><h2>Do primeiro clique à reserva</h2></div>
      <div className="steps">
        <div className="step"><div className="dot">1</div><h4>Descoberta</h4><p>Google, Instagram ou indicação levam ao site.</p></div>
        <div className="step"><div className="dot">2</div><h4>Exploração</h4><p>Fotos, comodidades e a nota 4,88.</p></div>
        <div className="step"><div className="dot">3</div><h4>Consideração</h4><p>Escolhe datas e vê a estimativa.</p></div>
        <div className="step"><div className="dot">4</div><h4>Reserva</h4><p>WhatsApp pronto ou pagamento direto.</p></div>
        <div className="step"><div className="dot">5</div><h4>Pós-estadia</h4><p>Confirmação, experiências e review.</p></div>
        <div className="step"><div className="dot">6</div><h4>Retorno</h4><p>Quem não fechou volta pelo anúncio.</p></div>
      </div>
    </div>
  </section>

  
  <section id="google">
    <div className="sec-head">
      <p className="eyebrow">Aparecer no Google</p>
      <h2>Como as pessoas vão encontrar a casa</h2>
      <p>Não basta ter o site no ar. Ele é construído para ser encontrado por quem pesquisa o Preá.</p>
    </div>
    <div className="g-grid">
      <div className="gcard"><h4><span className="d"></span>Páginas e blog</h4><p>O Preá, o kitesurf e os guias captam buscas e levam pra casa.</p></div>
      <div className="gcard"><h4><span className="d"></span>Ângulo Jericoacoara</h4><p>Muita gente busca Jeri. O Preá fica ao lado, e a gente pega esse tráfego.</p></div>
      <div className="gcard"><h4><span className="d"></span>Presença local</h4><p>Google Business, TripAdvisor e avaliações no Google.</p></div>
      <div className="gcard"><h4><span className="d"></span>Google Vacation Rentals</h4><p>A casa listada direto na busca do Google.</p></div>
      <div className="gcard"><h4><span className="d"></span>Fotos e vídeo próprios</h4><p>Mídia única, que o Google valoriza no ranqueamento.</p></div>
      <div className="gcard"><h4><span className="d"></span>Trilíngue</h4><p>Três idiomas triplicam as portas de entrada.</p></div>
    </div>
  </section>

  
  <section id="fases">
    <div className="sec-head"><p className="eyebrow">Como vamos construir</p><h2>Três fases</h2><p>A primeira já é uma vitrine que capta reserva. As seguintes viram um motor de reservas e crescimento.</p></div>
    <div className="ph-grid">
      <div className="ph a"><div className="n">Fase 1 · Fundação</div><h3>No ar e captando</h3><p className="goal">Uma vitrine linda que já traz reserva.</p>
        <ul><li>Site trilíngue no ar</li><li>Reserva pelo WhatsApp</li><li>Páginas e blog</li><li>Pronto para o Google</li></ul></div>
      <div className="ph b"><div className="n">Fase 2 · Reservas</div><h3>Fecha sozinho</h3><p className="goal">Reserva direta, sem depender de plataforma.</p>
        <ul><li>Calendário e cotação</li><li>Pagamento direto</li><li>Avaliações reais</li><li>Experiências e captura</li></ul></div>
      <div className="ph c"><div className="n">Fase 3 · Descoberta</div><h3>Encontrado todo dia</h3><p className="goal">Crescer no Google de forma contínua.</p>
        <ul><li>Blog crescendo</li><li>Google Business e Rentals</li><li>Backlinks do nicho</li><li>Mídia própria</li></ul></div>
    </div>
  </section>

  
  <section>
    <div className="measure">
      <h3>E a gente mede tudo</h3>
      <div className="mm">
        <div><b>Google Analytics</b><span>o que acontece no site</span></div>
        <div><b>Search Console</b><span>o que buscam pra achar a casa</span></div>
        <div><b>Remarketing</b><span>traz de volta quem não fechou</span></div>
      </div>
    </div>
  </section>

  
  <section id="passos">
    <div className="next">
      <p className="eyebrow">Próximos passos</p>
      <h2>Para começar, precisamos de você</h2>
      <div className="next-grid">
        <div className="ns"><span className="dot"></span><div><b>Fotos da casa</b><p>Banco ampliado: fachada, pôr do sol, área gourmet e kite.</p></div></div>
        <div className="ns"><span className="dot"></span><div><b>Acesso às avaliações</b><p>Para trazer as reviews reais do Airbnb pro site.</p></div></div>
        <div className="ns"><span className="dot"></span><div><b>Canal de reservas</b><p>Definir o sistema que sincroniza o calendário.</p></div></div>
        <div className="ns"><span className="dot"></span><div><b>Domínio</b><p>Confirmar o endereço do site, dentro do terraventos.com.</p></div></div>
      </div>
    </div>
  </section>
</div>

<footer>
  <div className="logo"><svg className="wave" viewBox="0 0 44 12" style={{"marginRight":"0"}}><path d="M2 8c4-8 8 0 12-4s8 8 12 0 8-8 12-4"/></svg></div>
  <div className="logo"><span className="name">terra ventos</span></div>
  <p className="contact" style={{"marginTop":"12px"}}>Um projeto Terra Ventos · <a href="mailto:info@terraventos.com.br">info@terraventos.com.br</a> · +55 (85) 9 8557-2807</p>
</footer>


      </body>
    </html>
  );
}
