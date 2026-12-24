import { useEffect, useState } from 'react';
import { ChevronRight, Gift, Heart, Snowflake, Sparkles, Star, X } from 'lucide-react';

type MemoryKind = 'letter' | 'memory' | 'gift';
type Memory = { id: string; title: string; eyebrow: string; description: string; kind: MemoryKind; image?: string };
const imageUrl = (filename: string) => `${import.meta.env.BASE_URL}images/${filename}`;

const memories: Memory[] = [
  { id: 'star', title: 'Uma carta para você', eyebrow: 'Abre quando sentir saudade', description: 'Amar você é a minha parte  predileta de todos os dias. Toda manhã acordo com o maior sentimento de amor por você minha queirda hummmmmmm minha preciosa, que este Natal seja só mais um capítulo bonito da nossa história, se inicia o nosso 3 Natal! — e que venham muitos outros ao seu lado bem juntinhos.', kind: 'letter' },
  { id: 'beginning', title: 'Onde tudo começou', eyebrow: 'Nosso querido dia de EXPOI', description: 'Alguns momentos parecem pequenos quando acontecem, mas ficam enormes dentro da gente e ainda mais quando se trata de nossas vivências de amor se tratando de todo o nosso inicio. Este foi o primeiro de tantos dias que eu escolheria viver de novo.', kind: 'memory', image: imageUrl('ondetudo-comecou.jpeg') },
  { id: 'laughter', title: 'O seu sorriso', eyebrow: 'A minha lembrança preferida', description: 'Se eu pudesse guardar uma coisa para sempre, seria a forma como você faz qualquer lugar que estamos parecer casa. Você é o meu lar.', kind: 'memory', image: imageUrl('minhalembranca-preferida.jpeg') },
  { id: 'future', title: 'Para todos os nossos amanhãs', eyebrow: 'Um desejo de Natal', description: 'Que a gente nunca perca a vontade de comemorar as pequenas coisas, de rir sem motivo e de escolher um ao outro todos os dias. Eu te amo com todo o meu coração!', kind: 'memory', image: imageUrl('umdesejo-natal.jpeg') },
  { id: 'beach', title: 'Nosso cantinho à beira-mar', eyebrow: 'Pés na areia, coração tranquilo', description: 'O som do mar, a brisa no rosto e você pertinho de mim, do jeito mais simples, qualquer dia vira especial quando se tem você nele.', kind: 'memory', image: imageUrl('2nos-praia.jpeg') },
  { id: 'matching', title: 'Do nosso jeito', eyebrow: 'Até combinando sem planejar', description: 'A gente tem dessas coincidências, mas planejamos simm, porque gostamos e muito de sair assim né princesa', kind: 'memory', image: imageUrl('combinandos.jpeg') },
  { id: 'rest', title: 'Uma pausinha', eyebrow: 'Quando o mundo fica quietinho', description: 'Não precisa de grandes planos. Descansar ao seu lado já é uma das minhas maravilhas de Deus que descobri quando nos conectamos.', kind: 'memory', image: imageUrl('deitados.jpeg') },
  { id: 'college', title: 'Um capítulo da nossa história', eyebrow: 'Entre caminhos e conquistas', description: 'Tenho orgulho de tudo que você é e de poder estar por perto em tantos momentos importantes de sua vida meu amorzinho.', kind: 'memory', image: imageUrl('faculdade.jpeg') },
  { id: 'sunny', title: 'Um dia para guardar', eyebrow: 'Sol, mar e boas risadas', description: 'Que a vida continue trazendo dias leves assim, cheios de alegria e com a melhor companheira do universo.', kind: 'memory', image: imageUrl('felizes-praia.jpeg') },
  { id: 'trip', title: 'Uma aventura a dois', eyebrow: 'Nosso passeio especial', description: 'O lugar fica ainda mais bonito quando estou descobrindo cada pedacinho dele com você.', kind: 'memory', image: imageUrl('fotona-hotel.jpeg') },
  { id: 'uniform', title: 'Nossas primeiras bolas de sorvete', eyebrow: 'A nossa primeira memória de bolinhas de sorvete', description: 'Em cada fase e em cada desafio, quero continuar aqui: celebrando nossas vitórias e acreditando no nosso amor. E kkkkk tomando vários sorvetes ao seu lado!!!!!!! ', kind: 'memory', image: imageUrl('primeira-memoria.jpeg') },
  { id: 'surprise-one', title: 'Vale um encontro', eyebrow: 'Uma surpresa esperando por você', description: 'Date cinema, já sabe que eu cuido das comidinhasss, só faz o docinho que eu cuido do resto.', kind: 'gift' },
  { id: 'surprise-two', title: 'Vale um abraço demorado', eyebrow: 'Resgate quando quiser', description: 'Apresente este cartão e ganhe um abraço sem hora para acabar, com direito a um ICE KISS.', kind: 'gift', image: imageUrl('quartel-bandeira.jpeg') },
];

const ornaments = [
  ['beginning', 'ornament-one', 'red'], ['laughter', 'ornament-two', 'blue'], ['future', 'ornament-three', 'rose'],
  ['beach', 'ornament-four', 'gold'], ['matching', 'ornament-five', 'mint'], ['rest', 'ornament-six', 'red'],
  ['college', 'ornament-seven', 'blue'], ['sunny', 'ornament-eight', 'gold'], ['trip', 'ornament-nine', 'rose'],
  ['uniform', 'ornament-ten', 'mint'],
] as const;

const snowflakes = Array.from({ length: 42 }, (_, index) => ({ id: index, left: `${(index * 37) % 100}%`, delay: `${(index % 8) * 0.7}s`, duration: `${5 + (index % 5)}s`, size: `${5 + (index % 4) * 2}px` }));
const loveLetter = [
  'Meu benzinho, feliz natal!!! Primeiramente agradecer a Deus por eu ter uma belezura que é você na minha vida.',
  'Estamos passando pelo o nosso terceiro natal junto e só temos o que agradecer, porque três natais são caraca, e temos infinitos natais juntos pela frente na terra não poderão ser infinitos mas juntos a Deus no céu eu acredito que sim, eu e você estaremos juntos, eu creio.',
  'Você é uma menina de ouro brilha como uma estrela cadente e anima todos os nossos dias, farei de tudo para ser o homem mais bondoso para você, o que irá realizar todos os seus e o que estará com você para tudo, o impossivel e o possivel eu semprei farei para você, sabe que eu te amo com Deus ama a igreja e todos os filhos dele.',
  'Te desejo o melhor natal e fim de ano possivel, te ter ao meu lado sempre será a minha maior dádiva e prêmio que Deus poderá me conceder.',
  'EU TE AMO, ETERNAMENTE.',
].join('\n\n'); // escreva a carta aqui

function App() {
  const [activeMemory, setActiveMemory] = useState<Memory | null>(null);
  const [now, setNow] = useState(() => new Date());
  const [letterOpened, setLetterOpened] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const startDate = new Date(2024, 8, 1);
  let years = now.getFullYear() - startDate.getFullYear();
  let months = now.getMonth() - startDate.getMonth();
  if (now.getDate() < startDate.getDate()) months -= 1;
  if (months < 0) { years -= 1; months += 12; }
  const anniversary = new Date(now.getFullYear(), now.getMonth() - (now.getDate() < startDate.getDate() ? 1 : 0), startDate.getDate());
  const days = Math.floor((new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime() - anniversary.getTime()) / 86400000);

  useEffect(() => {
    document.body.style.overflow = activeMemory ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [activeMemory]);

  const openMemory = (memoryId: string) => {
    const memory = memories.find((item) => item.id === memoryId);
    if (memory) { setLetterOpened(false); setActiveMemory(memory); }
  };

  return (
    <main className="app-shell">
      <div className="ambient-glow ambient-glow-left" /><div className="ambient-glow ambient-glow-right" />
      <section className="gift-experience" aria-label="Nosso Natal">
        <div className="snow-layer" aria-hidden="true">
          {snowflakes.map((flake) => <span className="snowflake" key={flake.id} style={{ left: flake.left, animationDelay: flake.delay, animationDuration: flake.duration, width: flake.size, height: flake.size }} />)}
        </div>
        <div className="snowy-background" aria-hidden="true">
          <div className="moon-haze" />
          <div className="mountain mountain-back" />
          <div className="mountain mountain-front" />
          <div className="snowy-pines"><span /><span /><span /><span /><span /></div>
          <div className="snow-ground" />
        </div>
        <div className="intro-copy">
          <p className="kicker"><Sparkles size={13} /> uma história só nossa</p>
          <h1>Nosso Natal</h1>
          <p className="intro-subtitle">Ainda temos <strong>12 surpresas</strong><br />esperando por você</p>
        </div>

        <section className="love-counter" aria-label="Mensagem de amor">
          <div className="counter-star"><Star size={18} fill="currentColor" /></div>
          <p className="counter-overline">O melhor presente é ter você</p>
          <div className="counter-numbers"><div><strong>{years}</strong><span>anos</span></div><div className="counter-divider" /><div><strong>{months}</strong><span>meses</span></div><div className="counter-divider" /><div><strong>{days}</strong><span>dias</span></div></div>
          <p className="counter-date"><span>e contando</span><strong className="live-clock">{now.toLocaleTimeString('pt-BR')}</strong><small>desde 1º de setembro de 2024</small></p>
        </section>

        <div className="tree-stage">
          <div className="tree-lights-back" aria-hidden="true" /><div className="tree-shadow" aria-hidden="true" />
          <div className="tree" aria-label="Árvore de Natal interativa">
            <div className="tree-depth-glow" aria-hidden="true" />
            <div className="tree-body" aria-hidden="true" />
            <div className="tree-top" /><div className="tree-middle" /><div className="tree-bottom" />
            <div className="tree-sprig sprig-one" /><div className="tree-sprig sprig-two" /><div className="tree-sprig sprig-three" /><div className="tree-sprig sprig-four" /><div className="tree-sprig sprig-five" /><div className="tree-sprig sprig-six" />
            <div className="tree-trunk" />
            <button className="star-button" type="button" aria-label="Abrir carta especial" onClick={() => openMemory('star')}><span className="star-rays" /><Star size={61} fill="url(#starGradient)" strokeWidth={1.2} /><span className="star-sparkle sparkle-one">✦</span><span className="star-sparkle sparkle-two">✧</span></button>

            {ornaments.map(([memoryId, className, color]) => {
              const memory = memories.find((item) => item.id === memoryId);
              return <button className={`ornament ${className} ornament-${color}`} key={`${memoryId}-${className}`} type="button" aria-label={`Abrir lembrança: ${memory?.title ?? ''}`} onClick={() => openMemory(memoryId)} style={{ backgroundImage: memory?.image ? `url(${memory.image})` : undefined }}><span className="ornament-shine" /></button>;
            })}
            <button className="tree-gift gift-left" type="button" aria-label="Abrir presente de encontro" onClick={() => openMemory('surprise-one')}><span className="gift-ribbon" /><span className="gift-lid" /></button>
            <button className="tree-gift gift-right" type="button" aria-label="Abrir presente de abraço" onClick={() => openMemory('surprise-two')}><span className="gift-ribbon" /><span className="gift-lid" /></button>
          </div>
        </div>

        <div className="tree-instruction"><span className="instruction-line" /><p><Sparkles size={13} /> toque nos enfeites para descobrir</p><span className="instruction-line" /></div>
        <footer className="experience-footer"><p>Feito com <Heart size={13} fill="currentColor" /> para o meu amor</p></footer>
      </section>

      {activeMemory && <div className="modal-backdrop" role="presentation" onMouseDown={() => setActiveMemory(null)}>
        <article className={`memory-modal modal-${activeMemory.kind}`} role="dialog" aria-modal="true" aria-labelledby="memory-title" onMouseDown={(event) => event.stopPropagation()}>
          <button className="modal-close" type="button" aria-label="Fechar surpresa" onClick={() => setActiveMemory(null)}><X size={19} /></button>
          {activeMemory.kind === 'letter' && <section className={`letter-experience ${letterOpened ? 'is-open' : ''}`}>
            <div className="letter-heading"><div className="letter-star-icon"><Star size={39} fill="currentColor" /></div><p className="modal-eyebrow">Uma carta escrita por você</p><h2 id="memory-title">Uma carta para você</h2><p>Nossa estrela brilha há {years} anos, {months} meses e {days} dias</p></div>
            {!letterOpened ? <button className="letter-envelope" type="button" onClick={() => setLetterOpened(true)} aria-label="Abrir envelope e ler a carta"><span className="envelope-holly">❧</span><span className="envelope-postmark">✧</span><span className="envelope-photos" aria-hidden="true"><img src={imageUrl('fotona-hotel.jpeg')} alt="" /><img src={imageUrl('deitados.jpeg')} alt="" /></span><span className="envelope-address">para alguém<br />muito especial</span><span className="envelope-hint">toque para abrir</span></button> : <div className="open-letter">
              <p className="letter-body">{loveLetter}</p>
            </div>}
          </section>}
          {activeMemory.kind === 'memory' && <><div className="photo-placeholder" role="img" aria-label={activeMemory.title} style={activeMemory.image ? { backgroundImage: `url(${activeMemory.image})` } : undefined}>{!activeMemory.image && <div className="photo-placeholder-inner"><Heart size={28} fill="currentColor" /><span>sua foto aqui</span><small>troque este espaço pela foto de vocês</small></div>}<span className="photo-tape" /></div><div className="modal-copy"><p className="modal-eyebrow">{activeMemory.eyebrow}</p><h2 id="memory-title">{activeMemory.title}</h2><p>{activeMemory.description}</p><div className="modal-date"><Snowflake size={14} /> uma memória para guardar</div></div></>}
          {activeMemory.kind === 'gift' && <div className="voucher-content">
            {activeMemory.image && <div className="voucher-photo" role="img" aria-label="Foto do casal no quartel" style={{ backgroundImage: `url(${activeMemory.image})` }} />}
            {!activeMemory.image && <div className="voucher-icon"><Gift size={30} /></div>}
            <p className="modal-eyebrow">{activeMemory.eyebrow}</p><h2 id="memory-title">{activeMemory.title}</h2>
            {activeMemory.id === 'surprise-one' ? <div className="movie-tickets" aria-label="Dois ingressos para Avengers: Doomsday">
              {[1, 2].map((ticket) => <div className="movie-ticket" key={ticket}><span className="movie-ticket-top">NOITE DE CINEMA</span><strong>AVENGERS<br />DOOMSDAY</strong><span className="movie-ticket-number">INGRESSO 0{ticket}</span><span className="movie-ticket-seat">LUGAR: AO SEU LADO</span></div>)}
            </div> : <div className="voucher-ticket"><span className="ticket-hole ticket-hole-left" /><span className="ticket-hole ticket-hole-right" /><p>VALE 01</p><strong>um abraço<br />demorado</strong><span>sem data para expirar</span></div>}
            <p className="voucher-description">{activeMemory.description}</p>
          </div>}
          <button className="modal-action" type="button" onClick={() => setActiveMemory(null)}>guardar no coração <ChevronRight size={15} /></button>
        </article>
      </div>}
      <svg className="hidden-svg" aria-hidden="true"><defs><linearGradient id="starGradient" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#fff5bc" /><stop offset="55%" stopColor="#f5c75c" /><stop offset="100%" stopColor="#d99037" /></linearGradient></defs></svg>
    </main>
  );
}

export default App;

