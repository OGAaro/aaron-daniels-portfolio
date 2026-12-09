import { useCallback, useEffect, useRef, useState } from 'react';
import Sprite from './Sprite';
import { contact, intro, menu, quests, adventures, route, testimonials, player } from './data';

const VIEWS = menu.map(m => m.id);
const PORTFOLIO = 'portfolio/';
const reduced = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

function viewFromHash() {
  const h = window.location.hash.slice(1);
  return VIEWS.includes(h) ? h : 'home';
}

/* ── Night skyline, drawn once from a seeded generator ─────────────────── */
function makeSkyline() {
  let seed = 7;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  const b = [];
  let x = -2;
  while (x < 162) {
    const w = 8 + Math.floor(rnd() * 12);
    const h = 18 + Math.floor(rnd() * 34);
    const lit = [];
    for (let wy = 90 - h + 4; wy < 84; wy += 4)
      for (let wx = x + 2; wx < x + w - 2; wx += 3) if (rnd() > 0.62) lit.push([wx, wy]);
    b.push({ x, w, h, lit, tone: rnd() > 0.5 ? '#2a1618' : '#321a1c' });
    x += w + (rnd() > 0.7 ? 2 : 0);
  }
  const s = Array.from({ length: 46 }, () => [Math.floor(rnd() * 160), Math.floor(rnd() * 46), rnd() > 0.8]);
  return { buildings: b, stars: s };
}
const SKY = makeSkyline();

function Skyline() {
  const { buildings, stars } = SKY;
  return (
    <svg className="sky" viewBox="0 0 160 90" preserveAspectRatio="xMidYMax slice" shapeRendering="crispEdges" aria-hidden="true">
      <defs>
        <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#140b0d" />
          <stop offset=".62" stopColor="#3b1a1e" />
          <stop offset="1" stopColor="#6e2a26" />
        </linearGradient>
      </defs>
      <rect width="160" height="90" fill="url(#dusk)" />
      {stars.map(([x, y, big], i) => (
        <rect key={i} className={i % 3 ? 'star' : 'star s2'} x={x} y={y} width={big ? 1.4 : 0.8} height={big ? 1.4 : 0.8} fill="#f2e9dc" />
      ))}
      <g fill="#f2e9dc">
        <rect x="124" y="10" width="10" height="10" />
        <rect x="123" y="12" width="12" height="6" />
        <rect x="126" y="9" width="6" height="12" />
      </g>
      <rect x="127" y="12" width="2" height="2" fill="#d9cbb5" />
      <rect x="130" y="16" width="2" height="1" fill="#d9cbb5" />
      {buildings.map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={90 - b.h} width={b.w} height={b.h} fill={b.tone} />
          <rect x={b.x} y={90 - b.h} width={b.w} height="1" fill="#4a2427" />
          {b.lit.map(([wx, wy], j) => (
            <rect key={j} x={wx} y={wy} width="1.5" height="2" fill={j % 5 ? '#d9c08a' : '#b23a3a'} />
          ))}
        </g>
      ))}
      <rect y="84" width="160" height="6" fill="#1b0f10" />
      <rect y="84" width="160" height="1" fill="#4a2427" />
    </svg>
  );
}

/* ── Dialogue box with a typewriter effect ─────────────────────────────── */
function Dialogue({ lines, onDone }) {
  const [i, setI] = useState(0);
  const [n, setN] = useState(reduced() ? lines[0].length : 0);
  const line = lines[i];
  const done = n >= line.length;

  useEffect(() => {
    if (done) return undefined;
    const t = setTimeout(() => setN(v => v + 2), 28);
    return () => clearTimeout(t);
  }, [n, done]);

  const next = () => {
    if (!done) return setN(line.length);
    if (i < lines.length - 1) {
      setI(i + 1);
      setN(reduced() ? lines[i + 1].length : 0);
    } else onDone?.();
  };

  return (
    <div className="dlg win" onClick={next}>
      <div className="dlg-name">BIT</div>
      <p className="dlg-text" aria-hidden="true">
        {line.slice(0, n)}
        <span className="ghost">{line.slice(n)}</span>
      </p>
      <p className="sr-only" aria-live="polite">{line}</p>
      <button type="button" className="dlg-next" onClick={e => { e.stopPropagation(); next(); }}>
        {i < lines.length - 1 ? 'Next' : 'Open menu'} <span className="blink" aria-hidden="true">▼</span>
      </button>
    </div>
  );
}

function Home({ go, focusMenu }) {
  const [blink, setBlink] = useState(false);
  useEffect(() => {
    if (reduced()) return undefined;
    const t = setInterval(() => { setBlink(true); setTimeout(() => setBlink(false), 160); }, 3400);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="home">
      <Skyline />
      <div className="home-copy">
        <p className="kicker">{contact.business}</p>
        <h1>Level up how your business runs.</h1>
        <p className="lede">
          IT consulting from Aaron Daniels Jr. Project management, automation and AI, web development,
          and application support. No project is too small or too large.
        </p>
        <div className="cta-row">
          <button className="btn btn-hot" onClick={() => go('save')}>▶ Start a quest</button>
          <button className="btn btn-ghost" onClick={() => go('quests')}>See the quests</button>
        </div>
      </div>
      <div className="guide">
        <Sprite name={blink ? 'bitBlink' : 'bit'} size={96} className="bob" title="BIT, the site's robot guide" />
      </div>
      <Dialogue lines={intro} onDone={focusMenu} />
    </div>
  );
}

/* ── Panels ─────────────────────────────────────────────────────────────── */
function QuestsPanel({ go }) {
  const [sel, setSel] = useState(0);
  const refs = useRef([]);
  const q = quests[sel];
  const onKey = e => {
    const k = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!k) return;
    e.preventDefault();
    const nx = (sel + k + quests.length) % quests.length;
    setSel(nx);
    refs.current[nx]?.focus();
  };
  return (
    <div className="quests">
      <div className="qlist" role="tablist" aria-orientation="vertical" aria-label="Services" onKeyDown={onKey}>
        {quests.map((x, i) => (
          <button
            key={x.id}
            ref={el => (refs.current[i] = el)}
            role="tab"
            id={`qt-${x.id}`}
            aria-selected={i === sel}
            aria-controls="quest-detail"
            tabIndex={i === sel ? 0 : -1}
            className="qitem"
            onClick={() => {
              setSel(i);
              if (window.innerWidth < 1080) document.getElementById('quest-detail')?.scrollIntoView({ block: 'start', behavior: reduced() ? 'auto' : 'smooth' });
            }}
          >
            <span className="cur" aria-hidden="true">▶</span>
            <Sprite name={x.icon} size={22} />
            <span>
              <b>{x.name}</b>
              <small>{x.service}</small>
            </span>
          </button>
        ))}
      </div>
      <article className="qdetail win" id="quest-detail" role="tabpanel" aria-labelledby={`qt-${q.id}`}>
        <h3>{q.name}</h3>
        <dl>
          <dt>Objective</dt>
          <dd>{q.objective}</dd>
          <dt>Loot you keep</dt>
          <dd>
            <ul>{q.loot.map(l => <li key={l}>{l}</li>)}</ul>
          </dd>
          <dt>Already cleared</dt>
          <dd>{q.proof}</dd>
        </dl>
        <p className="chips">{q.skills.map(s => <span key={s}>{s}</span>)}</p>
        <button className="btn btn-hot" onClick={() => go('save', q.service)}>▶ Accept this quest</button>
      </article>
    </div>
  );
}

function LogPanel() {
  return (
    <ol className="log">
      {adventures.map(a => (
        <li key={a.title} className="win entry">
          <p className="tag">{a.quest}</p>
          <h3>{a.title}</h3>
          <p className="where">{a.where}</p>
          <p>{a.text}</p>
          <p className="reward"><Sprite name="gem" size={14} /> <span><b>Reward:</b> {a.reward}</span></p>
        </li>
      ))}
    </ol>
  );
}

function RoutePanel({ go }) {
  return (
    <>
      <ol className="route">
        {route.map((r, i) => (
          <li key={r.name} className="stop">
            <span className="node"><Sprite name={r.icon} size={28} /></span>
            <div className="win">
              <h3><span className="sr-only">Step {i + 1}: </span>{r.name}</h3>
              <p>{r.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <button className="btn btn-hot" onClick={() => go('save')}>▶ Book the discovery call</button>
    </>
  );
}

function GuildPanel() {
  return (
    <>
      <p className="note">Sample layout: real client quotes go here once collected.</p>
      <div className="guild">
        {testimonials.map((t, i) => (
          <figure key={i} className="win quote empty">
            <Sprite name="bubble" size={26} />
            <blockquote>“{t.note}”</blockquote>
            <figcaption>{t.who}</figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}

/* Aaron's real headshot, downsampled to a 40px grid so it reads as pixel art */
function PixelPortrait() {
  const ref = useRef(null);
  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      const c = ref.current;
      if (!c) return;
      const ctx = c.getContext('2d');
      const s = Math.min(img.width, img.height);
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(img, (img.width - s) / 2, 0, s, s, 0, 0, 40, 40);
    };
    img.src = 'headshot-sm.jpg';
  }, []);
  return <canvas ref={ref} width="40" height="40" className="portrait" role="img" aria-label="Pixel portrait of Aaron Daniels Jr." />;
}

function PlayerPanel() {
  return (
    <div className="player">
      <section className="win pcard">
        <div className="pc-top">
          <div className="avatar"><PixelPortrait /></div>
          <div>
            <h3>{player.name}</h3>
            <p className="cls">{player.cls}</p>
            <p className="lv">LV {player.level} <small>years in the field</small></p>
            <p className="where">{contact.base}</p>
          </div>
        </div>
        <p>{player.bio}</p>
        <ul className="edu">{player.education.map(e => <li key={e}>{e}</li>)}</ul>
        <a className="btn btn-hot" href={PORTFOLIO}>Open full portfolio ▶</a>
      </section>
      <section className="win">
        <h3>Stats</h3>
        <ul className="stats">
          {player.stats.map(s => (
            <li key={s.name}>
              <span>{s.name}</span>
              <span className="bar" role="meter" aria-valuenow={s.pct} aria-valuemin={0} aria-valuemax={100} aria-label={s.name}>
                <i style={{ width: `${s.pct}%` }} />
              </span>
            </li>
          ))}
        </ul>
        <h3>Badges</h3>
        <ul className="badges">
          {player.badges.map(b => (
            <li key={b.name}>
              <Sprite name="medal" size={30} swap={{ r: '#b23a3a', g: '#d9c08a', s: '#8fb07a', b: '#cfd6e3' }[b.color]} />
              <span><b>{b.name}</b><small>{b.from}</small></span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function SavePanel({ preset }) {
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const submit = e => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = `New quest: ${f.get('kind')} (${f.get('name')})`;
    const body = [
      `Name: ${f.get('name')}`,
      `Email: ${f.get('email')}`,
      `Organization: ${f.get('org') || '-'}`,
      `Quest type: ${f.get('kind')}`,
      '',
      f.get('msg'),
    ].join('\n');
    if (contact.email) window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  const copy = async () => {
    try { await navigator.clipboard.writeText(contact.email); setCopied(true); } catch { setCopied(false); }
  };
  return (
    <div className="save">
      <form className="win form" onSubmit={submit}>
        <h3>Tell me about your quest</h3>
        <label>Your name<input name="name" required autoComplete="name" /></label>
        <label>Email<input name="email" type="email" required autoComplete="email" /></label>
        <label>Organization <small>(optional)</small><input name="org" autoComplete="organization" /></label>
        <label>Quest type
          <select name="kind" defaultValue={preset || quests[0].service}>
            {quests.map(q => <option key={q.id}>{q.service}</option>)}
            <option>Something else</option>
          </select>
        </label>
        <label>What's going on?<textarea name="msg" rows={4} required placeholder="The problem, rough timeline, and anything I should know." /></label>
        <button className="btn btn-hot" type="submit">▶ Save &amp; send</button>
        {sent && (
          <p className="saved" role="status">
            {contact.email
              ? `Your email app should open with everything filled in. If it didn't, write to ${contact.email}.`
              : 'Game saved! (Preview only: the contact form gets connected once contact details are added.)'}
          </p>
        )}
      </form>
      <aside className="win direct">
        <h3>Or reach me directly</h3>
        <ul>
          <li><b>Email</b> {contact.email ? <><a href={`mailto:${contact.email}`}>{contact.email}</a> <button type="button" className="mini" onClick={copy}>{copied ? 'Copied' : 'Copy'}</button></> : <span className="ph">Business email coming soon</span>}</li>
          <li><b>Phone</b> {contact.phone ? <a href={contact.phoneHref}>{contact.phone}</a> : <span className="ph">Phone coming soon</span>}</li>
          <li><b>LinkedIn</b> {contact.linkedin ? <a href={contact.linkedin} target="_blank" rel="noreferrer">Profile</a> : <span className="ph">Link coming soon</span>}</li>
        </ul>
        <p className="open-door">Not sure if your project fits? Send it anyway. No project is too small or too large, and I'll tell you honestly what can be done.</p>
        {contact.booking ? (
          <a className="btn btn-ghost" href={contact.booking} target="_blank" rel="noreferrer">Book a 30-minute call</a>
        ) : (
          <p className="note">A booking link for the free discovery call goes here.</p>
        )}
        <p className="where">{contact.base}</p>
      </aside>
    </div>
  );
}

/* ── Shell ──────────────────────────────────────────────────────────────── */
export default function App() {
  const [view, setView] = useState(viewFromHash);
  const [preset, setPreset] = useState('');
  const menuRefs = useRef({});
  const headRef = useRef(null);
  const lastView = useRef('quests');

  useEffect(() => {
    const on = () => setView(viewFromHash());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);

  const go = useCallback((id, pre) => {
    if (pre !== undefined) setPreset(pre);
    lastView.current = id;
    if (window.location.hash !== `#${id}`) window.location.hash = id;
    setView(id);
  }, []);

  const back = useCallback(() => {
    window.history.pushState(null, '', window.location.pathname + window.location.search);
    setView('home');
    setTimeout(() => menuRefs.current[lastView.current]?.focus(), 0);
  }, []);

  const focusMenu = () => menuRefs.current[menu[0].id]?.focus();

  useEffect(() => {
    if (view !== 'home') {
      headRef.current?.focus({ preventScroll: true });
      if (window.innerWidth < 900) headRef.current?.scrollIntoView({ block: 'start', behavior: reduced() ? 'auto' : 'smooth' });
    }
    const m = menu.find(x => x.id === view);
    document.title = m ? `${m.label} · ${contact.business}` : `${contact.business} · IT consulting by Aaron Daniels Jr.`;
  }, [view]);

  useEffect(() => {
    const on = e => {
      if (e.key === 'Escape' && view !== 'home') back();
    };
    window.addEventListener('keydown', on);
    return () => window.removeEventListener('keydown', on);
  }, [view, back]);

  const onMenuKey = e => {
    const ids = menu.map(m => m.id);
    const cur = ids.indexOf(document.activeElement?.dataset?.id);
    let nx = null;
    if (e.key === 'ArrowDown') nx = (cur + 1) % ids.length;
    if (e.key === 'ArrowUp') nx = (cur - 1 + ids.length) % ids.length;
    if (e.key === 'Home') nx = 0;
    if (e.key === 'End') nx = ids.length - 1;
    if (nx !== null) { e.preventDefault(); menuRefs.current[ids[nx]]?.focus(); }
  };

  const cur = menu.find(m => m.id === view);
  const panels = {
    quests: <QuestsPanel go={go} />,
    log: <LogPanel />,
    route: <RoutePanel go={go} />,
    guild: <GuildPanel />,
    player: <PlayerPanel />,
    save: <SavePanel preset={preset} key={preset} />,
  };

  return (
    <div className="game">
      <a className="skip" href="#screen">Skip to content</a>
      <header className="hud">
        <a className="logo" href="./" onClick={e => { e.preventDefault(); back(); }}>
          <Sprite name="gem" size={22} />
          <span>ADJR<em>consulting</em></span>
        </a>
        <nav className="hud-links" aria-label="Site">
          <a href={PORTFOLIO}>Portfolio</a>
          <button className="btn btn-hot sm" onClick={() => go('save')}>▶ Start a quest</button>
        </nav>
      </header>

      <main className="stage">
        <section id="screen" className={`screen ${view === 'home' ? 'is-home' : 'is-panel'}`} aria-label={cur ? cur.label : 'Home'}>
          {view === 'home' ? (
            <Home go={go} focusMenu={focusMenu} />
          ) : (
            <div className="panel">
              <div className="panel-head">
                <button className="btn btn-ghost sm" onClick={back}>◀ Back <small>Esc</small></button>
                <h2 ref={headRef} tabIndex={-1}>
                  <Sprite name={cur.icon} size={26} /> {cur.label}
                  <small>{cur.hint}</small>
                </h2>
              </div>
              {panels[view]}
            </div>
          )}
        </section>

        <nav className="menu win" aria-label="Main menu" onKeyDown={onMenuKey}>
          <p className="menu-title">MENU</p>
          <ul>
            {menu.map(m => (
              <li key={m.id}>
                <button
                  ref={el => (menuRefs.current[m.id] = el)}
                  data-id={m.id}
                  className={`mitem ${view === m.id ? 'on' : ''}`}
                  aria-current={view === m.id ? 'page' : undefined}
                  onClick={() => go(m.id)}
                >
                  <span className="cur" aria-hidden="true">▶</span>
                  <Sprite name={m.icon} size={22} />
                  <span className="mlabel">
                    {m.label}
                    <small>{m.hint}</small>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <p className="menu-help" aria-hidden="true">↑↓ move · Enter select · Esc back</p>
        </nav>
      </main>

      <footer className="status">
        <span>© {new Date().getFullYear()} {contact.business}</span>
        {contact.email && <a href={`mailto:${contact.email}`}>{contact.email}</a>}
        {contact.linkedin && <a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
        <span>{contact.base}</span>
        <a href={PORTFOLIO}>Full portfolio</a>
      </footer>
    </div>
  );
}
