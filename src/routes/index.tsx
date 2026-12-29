import { createFileRoute } from '@tanstack/react-router';
import { ArrowDown, ArrowUpRight, Brain, Camera, Heart, HeartHandshake, Sparkles, Sun, Flower2, Instagram, MessageCircle, Check, Quote } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import portrait from '@/assets/retrato.asset.json';

const whatsapp = 'https://wa.me/5547984205652?text=' + encodeURIComponent('Oi, Adriana! Quero saber mais sobre o Bem Me Quero Mulher.');
const description = 'Uma jornada de acolhimento, autoconhecimento e retratos com Adriana Amorim. Terapia Integrativa Emocional para mulheres, com atendimento online.';
export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Bem Me Quero Mulher — Terapia & Retrato | Adriana Amorim' },
    { name: 'description', content: description },
    { property: 'og:title', content: 'Bem Me Quero Mulher — Terapia & Retrato' },
    { property: 'og:description', content: description },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Home,
});

function Contact({ children = 'Entre em contato e saiba mais', gold = false }: { children?: React.ReactNode; gold?: boolean }) {
  return <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={`contact-button ${gold ? 'contact-gold' : ''}`}><MessageCircle size={18} strokeWidth={1.6} /><span>{children}</span><ArrowUpRight size={18} strokeWidth={1.6} /></a>;
}
function SectionLabel({ children }: { children: React.ReactNode }) { return <div className="section-label"><span />{children}<span /></div>; }
const benefits = [
  { icon: Brain, title: 'Reprogramar sua mente', text: 'Construir novas formas de olhar para si e para a sua história.' },
  { icon: HeartHandshake, title: 'Liberar emoções do passado', text: 'Acolher o que dói e abrir espaço para novos caminhos.' },
  { icon: Sparkles, title: 'Fortalecer sua autoestima', text: 'Reconhecer seu valor, para além do que esperam de você.' },
  { icon: Flower2, title: 'Descobrir sua verdadeira identidade', text: 'Se reconectar com a mulher que existe dentro de você.' },
  { icon: Sun, title: 'Viver com leveza e propósito', text: 'Cultivar escolhas que respeitem seu tempo e sua essência.' },
];
const faqs = [
  ['Preciso ter feito terapia antes?', 'Não. Você pode começar mesmo que nunca tenha feito terapia. A jornada é um espaço de acolhimento, respeitando sua história, suas necessidades e o seu ritmo.'],
  ['Como funcionam as 10 sessões?', 'O projeto inclui 10 sessões terapêuticas com técnicas da Terapia Integrativa Emocional. Na conversa inicial, Adriana explica a proposta, a organização dos encontros e como a jornada pode acolher suas necessidades.'],
  ['O atendimento é online?', 'Sim. As sessões terapêuticas são realizadas online, para que você possa participar de um lugar onde se sinta confortável e tenha privacidade.'],
  ['Quando acontece a sessão fotográfica?', 'A sessão fotográfica é uma celebração da sua jornada. O momento, o local e os detalhes são combinados diretamente com Adriana, de acordo com a organização do projeto.'],
  ['Como posso começar?', 'O primeiro passo é conversar com Adriana pelo WhatsApp. Você poderá tirar suas dúvidas, conhecer os detalhes do projeto e entender se essa jornada faz sentido para você.'],
];

function Home() {
  return <div className="landing">
    <header className="site-header wrap">
      <a className="wordmark" href="#inicio" aria-label="Bem Me Quero Mulher — início"><Flower2 size={27} strokeWidth={1} /><span>bem me quero<span className="wordmark-small">MULHER · TERAPIA & RETRATO</span></span></a>
      <nav aria-label="Navegação principal"><a href="#projeto">O projeto</a><a href="#adriana">Sobre Adriana</a><a href="#duvidas">Dúvidas</a></nav>
      <a className="header-contact" href={whatsapp} target="_blank" rel="noopener noreferrer">Vamos conversar <ArrowUpRight size={15} /></a>
    </header>
    <main>
      <section className="hero wrap" id="inicio">
        <div className="hero-copy">
          <div className="eyebrow"><span className="small-star">✧</span> UM PROJETO PARA MULHERES · ATENDIMENTO ONLINE</div>
          <h1>BEM ME QUERO<br /><span>MULHER</span></h1>
          <div className="hero-script">Terapia & Retrato</div>
          <div className="fine-rule" />
          <h2>Cuidar da sua mente também<br className="desktop-break" /> é revelar o seu brilho.</h2>
          <p>Uma jornada de acolhimento e cura emocional para se reencontrar com a sua verdadeira essência — e celebrar, em retratos, a mulher que você é.</p>
          <Contact />
          <div className="hero-note"><Heart size={13} strokeWidth={1.5} /> Um espaço seguro para você ser, sentir e florescer.</div>
        </div>
        <div className="hero-art">
          <span className="arch-outline" aria-hidden="true" />
          <div className="hero-photo"><img src={portrait.url} alt="Retrato ilustrativo de uma mulher em um momento de acolhimento e serenidade" fetchPriority="high" /><div className="photo-shade" /><span className="photo-quote">Seu recomeço pode<br /><em>começar em você.</em></span></div>
          <Flower2 className="art-flower" size={128} strokeWidth={0.6} aria-hidden="true" />
          <span className="photo-caption">IMAGEM ILUSTRATIVA · ESPAÇO PARA SUA FOTO</span>
          <div className="floating-note"><Sparkles size={23} strokeWidth={1} /><span>Reconheça sua essência.<br /><em>Celebre a sua história.</em></span></div>
        </div>
      </section>
      <a href="#acolhimento" className="scroll-cue">UM CONVITE PARA OLHAR PARA SI <ArrowDown size={15} /></a>
      <div className="values-ribbon"><span>ACOLHER</span><Flower2 size={17} strokeWidth={1} /><span>RESSIGNIFICAR</span><Flower2 size={17} strokeWidth={1} /><span>FLORESCER</span><Flower2 size={17} strokeWidth={1} /><span>SE BEM QUERER</span></div>
      <section className="recognition section-space wrap" id="acolhimento">
        <SectionLabel>UM OLHAR DE ACOLHIMENTO</SectionLabel>
        <h2 className="section-title">Você se reconhece <em>aqui?</em></h2>
        <p className="section-intro">Talvez você tenha aprendido a cuidar de todo mundo.<br />Mas quem tem cuidado de você?</p>
        <div className="recognition-grid">
          <div className="recognition-item"><Heart size={25} strokeWidth={1} /><h3>A mente não descansa</h3><p>A ansiedade ocupa seus pensamentos, e até nos dias tranquilos é difícil se sentir em paz.</p></div>
          <div className="recognition-item"><Flower2 size={25} strokeWidth={1} /><h3>O passado ainda pesa</h3><p>Feridas da infância, traumas e culpas que você carrega em silêncio ainda atravessam sua vida.</p></div>
          <div className="recognition-item"><Sparkles size={25} strokeWidth={1} /><h3>Você se perdeu de si</h3><p>Entre tantas responsabilidades, sua autoestima ficou para depois. Você está cansada de ser forte.</p></div>
        </div>
        <div className="reassurance">Você não precisa dar conta de tudo sozinha. <span>Aqui, a sua história tem lugar.</span></div>
      </section>
      <section className="project-section section-space" id="projeto"><div className="wrap">
        <SectionLabel>CUIDADO QUE SE TORNA CELEBRAÇÃO</SectionLabel>
        <h2 className="section-title">Um reencontro por dentro.<br /><em>Um novo olhar por fora.</em></h2>
        <p className="section-intro">Terapia e fotografia, juntas em uma jornada inteiramente sua.</p>
        <div className="project-card"><div className="project-badge">O PROJETO QUE UNE</div>
          <div className="project-half"><Brain size={44} strokeWidth={1} /><div className="step-number">01 / ACOLHER E RESSIGNIFICAR</div><h3>10 sessões<br /><em>terapêuticas</em></h3><p>Com técnicas transformadoras da Terapia Integrativa Emocional, em um espaço de escuta, cuidado e autoconhecimento.</p><span className="project-detail"><Check size={14} /> Atendimento online · No seu ritmo</span></div>
          <div className="project-plus">&</div>
          <div className="project-half"><Camera size={44} strokeWidth={1} /><div className="step-number">02 / RECONHECER E CELEBRAR</div><h3>Uma sessão<br /><em>fotográfica especial</em></h3><p>Para celebrar sua transformação com lindos retratos. Um convite para se ver com mais carinho e reconhecer sua própria beleza.</p><span className="project-detail"><Check size={14} /> Um registro da sua essência</span></div>
        </div>
        <div className="project-bottom">Não é sobre se tornar outra mulher. <em>É sobre voltar a ser você.</em></div>
      </div></section>
      <section className="benefits section-space wrap"><SectionLabel>CAMINHOS POSSÍVEIS</SectionLabel><h2 className="section-title">Nessa jornada, <em>você vai</em></h2><p className="section-intro">Encontrar espaço para cultivar novas possibilidades, um passo de cada vez.</p><div className="benefit-grid">{benefits.map(({ icon: Icon, title, text }, i) => <article className="benefit-card" key={title}><span className="benefit-number">0{i + 1}</span><Icon size={30} strokeWidth={1} /><h3>{title}</h3><p>{text}</p></article>)}</div><p className="gentle-note">Cada história é única. A jornada respeita seu processo, sem promessas de resultados garantidos.</p></section>
      <section className="about-section section-space" id="adriana"><div className="wrap about-grid">
        <div className="about-photo-block"><div className="about-photo"><img src={portrait.url} alt="Imagem ilustrativa; espaço reservado para o retrato de Adriana Amorim" loading="lazy" /></div><span className="photo-caption">ESPAÇO PARA A FOTO DA ADRIANA · IMAGEM ILUSTRATIVA</span><div className="about-photo-label">Um olhar sensível.<br /><em>Um cuidado de mulher para mulher.</em></div></div>
        <div className="about-copy"><div className="eyebrow">QUEM CAMINHA COM VOCÊ</div><h2 className="about-name">Adriana Amorim</h2><p className="about-role">Terapeuta Integrativa Emocional<br />Especialista em Mulheres · Fotógrafa</p><span className="location">Itajaí/SC · Atendimento online</span><Quote className="quote-icon" size={25} strokeWidth={1} /><blockquote>Eu ajudo mulheres que carregam o peso da infância, da culpa e do cansaço a se reencontrarem. Unindo Terapia Integrativa Emocional, neurociência e fé, para elas saírem da sobrevivência e voltarem a se sentir bem consigo. E no Bem-Me-Quero Mulher, também celebram esse renascimento através do retrato.</blockquote><div className="approach"><Flower2 size={23} strokeWidth={1} /><p>Um cuidado que une <strong>neurociência, acolhimento sistêmico e princípios cristãos</strong>, voltado à história de cada mulher.</p></div><a className="text-contact" href={whatsapp} target="_blank" rel="noopener noreferrer">Quero conversar com a Adriana <ArrowUpRight size={16} /></a></div>
      </div></section>
      <section className="faq-section section-space wrap" id="duvidas"><div className="faq-heading"><SectionLabel>COM CALMA, SEM DÚVIDAS</SectionLabel><h2 className="section-title">Talvez você queira <em>saber…</em></h2><p className="section-intro">Algumas respostas para acolher seus primeiros passos.</p></div><Accordion type="single" collapsible className="faq-list">{faqs.map(([question, answer], i) => <AccordionItem value={`faq-${i}`} key={question}><AccordionTrigger className="faq-trigger">{question}</AccordionTrigger><AccordionContent className="faq-answer">{answer}</AccordionContent></AccordionItem>)}</Accordion></section>
      <section className="final-section"><Flower2 size={56} strokeWidth={0.7} /><div className="eyebrow">UM NOVO CAPÍTULO, UM OLHAR MAIS GENTIL</div><h2>Pronta para se <em>bem querer?</em></h2><p>Você merece um espaço para ser ouvida, se reencontrar<br className="desktop-break" /> e celebrar a sua história. Vamos dar o primeiro passo?</p><Contact gold>Quero começar minha jornada</Contact><span className="final-note">Com acolhimento, no seu tempo.</span></section>
    </main>
    <footer className="site-footer wrap"><div><span className="footer-brand">bem me quero mulher</span><span className="footer-tag">TERAPIA | AUTOCONHECIMENTO | FOTOGRAFIA</span></div><a href="https://www.instagram.com/adrianaamorim.terapeuta/" target="_blank" rel="noopener noreferrer"><Instagram size={16} strokeWidth={1.5} /> @adrianaamorim.terapeuta</a><span className="footer-location">Itajaí/SC · Online</span><div className="footer-bottom">© {new Date().getFullYear()} Adriana Amorim. Todos os direitos reservados.<span>Feito para acolher a sua essência.</span></div></footer>
    <a className="floating-whatsapp" href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Conversar com Adriana pelo WhatsApp"><MessageCircle size={26} strokeWidth={1.5} /></a>
  </div>;
}
