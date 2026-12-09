import { useCallback, useEffect, useRef, useState } from 'react';
import Sprite from './Sprite';
import { contact, intro, menu, quests, adventures, route, testimonials, player } from './data';

const A11Y = { id: 'accessibility', label: 'ACCESSIBILITY', hint: 'Statement', icon: 'shield' };
const VIEWS = [...menu.map(m => m.id), A11Y.id];
const PORTFOLIO = 'portfolio/';
const MOTION_KEY = 'adjr-motion';
// Motion is off when the OS asks for reduced motion, or when the visitor turns it off on the site.
const reduced = () =>
  typeof window !== 'undefined' &&
  (document.documentElement.dataset.motion === 'off' || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

function viewFromHash() {
  const h = window.location.hash.slice(1);
  return VIEWS.includes(h) ? h : 'home';
}

/* ── Night stadium under a city skyline, drawn once from a seeded generator ─────────────────── */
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
      {/* stadium: light towers, stands, and the field */}
      {[126].map(x => (
        <g key={x}>
          <rect x={x - 10} y="14" width="24" height="26" fill="#f2e9dc" opacity=".07" />
          <rect x={x - 4} y="20" width="12" height="7" fill="#1b0f10" />
          {[0, 3, 6, 9].map(d => <rect key={d} x={x - 3 + d} y="21" width="2" height="2" fill="#f2e9dc" />)}
          {[0, 3, 6, 9].map(d => <rect key={d} x={x - 3 + d} y="24" width="2" height="2" fill="#f2e9dc" />)}
          <rect x={x + 1} y="27" width="2" height="49" fill="#1b0f10" />
        </g>
      ))}
      <rect y="70" width="160" height="6" fill="#241315" />
      {Array.from({ length: 40 }, (_, i) => <rect key={i} x={i * 4 + 1} y={i % 2 ? 71 : 73} width="2" height="2" fill={i % 3 ? '#6e2a26' : '#d9c08a'} opacity=".55" />)}
      <rect y="76" width="160" height="14" fill="#2b3a26" />
      <rect y="76" width="160" height="1" fill="#f2e9dc" opacity=".6" />
      {[20, 40, 60, 80, 100, 120, 140].map(x => <rect key={x} x={x} y="77" width="1" height="13" fill="#f2e9dc" opacity=".35" />)}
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
    const t = setTimeout(() => setN(v => (reduced() ? line.length : v + 2)), 28);
    return () => clearTimeout(t);
  }, [n, done, line.length]);

  const next = () => {
    if (!done) return setN(line.length);
    if (i < lines.length - 1) {
      setI(i + 1);
      setN(reduced() ? lines[i + 1].length : 0);
    } else onDone?.();
  };

  return (
    <div className="dlg win" onClick={next}>
      <div className="dlg-name">PAM</div>
      <p className="dlg-text" aria-hidden="true">
        {line.slice(0, n)}
        <span className="ghost">{line.slice(n)}</span>
      </p>
      <p className="sr-only" aria-live="polite">{line}</p>
      <button type="button" className="dlg-next" onClick={e => { e.stopPropagation(); next(); }}>
        {i < lines.length - 1 ? 'Next' : 'Go to the menu'} <span className="blink" aria-hidden="true">{i < lines.length - 1 ? '▼' : '▶'}</span>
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
        <h1>Build a winning game plan for your tech.</h1>
        <p className="lede">
          IT consulting from Aaron Daniels Jr. Project management, automation and AI, web development,
          and application support. No project is too small or too large.
        </p>
        <div className="cta-row">
          <button className="btn btn-hot" onClick={() => go('kickoff')}>▶ Kick off a project</button>
          <button className="btn btn-ghost" onClick={() => go('playbook')}>See the playbook</button>
        </div>
      </div>
      <div className="guide">
        <Sprite name={blink ? 'pamBlink' : 'pam'} size={96} className="bob" title="PAM, the site's robot guide" />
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
      <div className="qdetail win" id="quest-detail" role="tabpanel" aria-labelledby={`qt-${q.id}`}>
        <h2>{q.name}</h2>
        <dl>
          <dt>The challenge</dt>
          <dd>{q.objective}</dd>
          <dt>What you get</dt>
          <dd>
            <ul>{q.loot.map(l => <li key={l}>{l}</li>)}</ul>
          </dd>
          <dt>Track record</dt>
          <dd>{q.proof}</dd>
        </dl>
        <p className="chips">{q.skills.map(s => <span key={s}>{s}</span>)}</p>
        <button className="btn btn-hot" onClick={() => go('kickoff', q.service)}>▶ Run this play</button>
      </div>
    </div>
  );
}

function LogPanel() {
  return (
    <ol className="log">
      {adventures.map(a => (
        <li key={a.title} className="win entry">
          <p className="tag">{a.play}</p>
          <h2>{a.title}</h2>
          <p className="where">{a.where}</p>
          <p>{a.text}</p>
          <p className="reward"><Sprite name="trophy" size={14} /> <span><b>Final score:</b> {a.score}</span></p>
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
              <h2><span className="sr-only">Step {i + 1}: </span>{r.name}</h2>
              <p>{r.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <button className="btn btn-hot" onClick={() => go('kickoff')}>▶ Book the scouting call</button>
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
            <h2>{player.name}</h2>
            <p className="cls"><span className="sr-only">Position: </span>{player.cls}</p>
            <p className="lv">{player.level}+ <small>seasons in the field</small></p>
            <p className="where">{contact.base}</p>
          </div>
        </div>
        <p>{player.bio}</p>
        <ul className="edu">{player.education.map(e => <li key={e}>{e}</li>)}</ul>
        <a className="btn btn-hot" href={PORTFOLIO}>Open full portfolio ▶</a>
      </section>
      <section className="win">
        <h2>Stats</h2>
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
        <h2>Trophy case</h2>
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

const ariaFor = (k, errors, hint) => ({
  'aria-required': true,
  'aria-invalid': errors[k] ? true : undefined,
  'aria-describedby': [hint && `h-${k}`, errors[k] && `e-${k}`].filter(Boolean).join(' ') || undefined,
});

function Field({ id, label, req, hint, error, children }) {
  return (
    <div className={`field ${error ? 'has-err' : ''}`}>
      <label htmlFor={`f-${id}`}>{label}{req && <span className="req" aria-hidden="true"> *</span>}</label>
      {hint && <span className="hint" id={`h-${id}`}>{hint}</span>}
      {children}
      {error && <span className="err" id={`e-${id}`}>{error}</span>}
    </div>
  );
}

function A11yPanel({ go }) {
  return (
    <div className="win a11y">
      <h2>Our commitment</h2>
      <p>
        {contact.business} wants this site to work for everyone, including people who use screen readers, keyboards,
        switch devices, voice control, magnification, or who are sensitive to motion. We aim to meet the{' '}
        <a href="https://www.w3.org/TR/WCAG22/" target="_blank" rel="noreferrer">Web Content Accessibility Guidelines (WCAG) 2.2, Level AA</a>.
      </p>
      <h2>What we have done</h2>
      <ul>
        <li>Everything works with a keyboard: arrow keys move through menus, Enter selects, and Esc goes back.</li>
        <li>A "Skip to content" link, clear headings, and labeled page regions for screen readers.</li>
        <li>Text and controls meet AA color contrast, and focus is always visible.</li>
        <li>An Animations switch at the top of every screen, and animations stay off if your device asks for reduced motion.</li>
        <li>The game art is decorative and hidden from screen readers; all information is in real text.</li>
        <li>Form fields have visible labels, and errors are announced and explained in words.</li>
        <li>Pages reflow on small screens and when zoomed to 400%.</li>
        <li>We check pages with automated tools (axe) and by hand with a keyboard and screen reader.</li>
      </ul>
      <h2>Known limitations</h2>
      <ul>
        <li>The separate portfolio page is being reviewed against the same standard.</li>
        <li>Links to other websites go to content we don't control.</li>
      </ul>
      <h2>Feedback</h2>
      <p>
        If anything on this site is hard to use, please tell us and we will fix it or get you the information another way.
        {contact.email
          ? <> Email <a href={`mailto:${contact.email}`}>{contact.email}</a>{contact.phone && <> or call <a href={contact.phoneHref}>{contact.phone}</a></>}.</>
          : ' Use the contact form, or the email address listed there once it is published.'}{' '}
        We aim to respond within 2 business days.
      </p>
      <button className="btn btn-hot" onClick={() => go('kickoff')}>Report a problem</button>
      <p className="where">Last reviewed: December 2026</p>
    </div>
  );
}

function SavePanel({ preset }) {
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const [errors, setErrors] = useState({});
  const formRef = useRef(null);
  const validate = f => {
    const er = {};
    if (!String(f.get('name')).trim()) er.name = 'Enter your name.';
    const em = String(f.get('email')).trim();
    if (!em) er.email = 'Enter your email address.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) er.email = 'Enter an email address like name@example.com.';
    if (!String(f.get('msg')).trim()) er.msg = 'Tell me a little about your project.';
    return er;
  };
  const submit = e => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const er = validate(f);
    setErrors(er);
    if (Object.keys(er).length) {
      setSent(false);
      formRef.current?.querySelector(`[name="${Object.keys(er)[0]}"]`)?.focus();
      return;
    }
    const subject = `New project: ${f.get('kind')} (${f.get('name')})`;
    const body = [
      `Name: ${f.get('name')}`,
      `Email: ${f.get('email')}`,
      `Organization: ${f.get('org') || '-'}`,
      `Looking for: ${f.get('kind')}`,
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
      <form className="win form" onSubmit={submit} noValidate ref={formRef} aria-labelledby="form-title">
        <h2 id="form-title">Tell me about your project</h2>
        <p className="req-note">Fields marked <span aria-hidden="true">*</span><span className="sr-only">with an asterisk</span> are required.</p>
        {Object.keys(errors).length > 0 && (
          <div className="err-sum" role="alert">
            {Object.keys(errors).length === 1 ? 'There is 1 problem' : `There are ${Object.keys(errors).length} problems`} with the form:
            <ul>{Object.entries(errors).map(([k, m]) => <li key={k}><a href={`#f-${k}`} onClick={ev => { ev.preventDefault(); document.getElementById(`f-${k}`)?.focus(); }}>{m}</a></li>)}</ul>
          </div>
        )}
        <Field id="name" label="Your name" req error={errors.name}><input id="f-name" name="name" autoComplete="name" {...ariaFor('name', errors)} /></Field>
        <Field id="email" label="Email" req error={errors.email}><input id="f-email" name="email" type="email" autoComplete="email" {...ariaFor('email', errors)} /></Field>
        <Field id="org" label="Organization" hint="Optional"><input id="f-org" name="org" autoComplete="organization" aria-describedby="h-org" /></Field>
        <Field id="kind" label="What do you need?">
          <select id="f-kind" name="kind" defaultValue={preset || quests[0].service}>
            {quests.map(q => <option key={q.id}>{q.service}</option>)}
          </select>
        </Field>
        <Field id="msg" label="What's going on?" req error={errors.msg} hint="The problem, rough timeline, and anything I should know.">
          <textarea id="f-msg" name="msg" rows={4} {...ariaFor('msg', errors, true)} />
        </Field>
        <button className="btn btn-hot" type="submit">▶ Send it</button>
        {sent && (
          <p className="saved" role="status">
            {contact.email
              ? `Your email app should open with everything filled in. If it didn't, write to ${contact.email}.`
              : 'Ball is in our court! (Preview only: the contact form gets connected once contact details are added.)'}
          </p>
        )}
      </form>
      <aside className="win direct">
        <h2>Or reach me directly</h2>
        <ul>
          <li><b>Email</b> {contact.email ? <><a href={`mailto:${contact.email}`}>{contact.email}</a> <button type="button" className="mini" onClick={copy}>{copied ? 'Copied' : 'Copy'}</button></> : <span className="ph">Business email coming soon</span>}</li>
          <li><b>Phone</b> {contact.phone ? <a href={contact.phoneHref}>{contact.phone}</a> : <span className="ph">Phone coming soon</span>}</li>
          <li><b>LinkedIn</b> {contact.linkedin ? <a href={contact.linkedin} target="_blank" rel="noreferrer">Profile</a> : <span className="ph">Link coming soon</span>}</li>
        </ul>
        <p className="open-door">Not sure if your project fits? Send it anyway. No project is too small or too large, and I'll tell you honestly what can be done.</p>
        {contact.booking ? (
          <a className="btn btn-ghost" href={contact.booking} target="_blank" rel="noreferrer">Book a 30-minute scouting call</a>
        ) : (
          <p className="note">A booking link for the free scouting call goes here.</p>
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
  const lastView = useRef('playbook');

  const [motion, setMotion] = useState(() => {
    try { return localStorage.getItem(MOTION_KEY) !== 'off'; } catch { return true; }
  });
  useEffect(() => {
    document.documentElement.dataset.motion = motion ? 'on' : 'off';
    try { localStorage.setItem(MOTION_KEY, motion ? 'on' : 'off'); } catch { /* storage unavailable */ }
  }, [motion]);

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

  // "Go to the menu": scroll the menu into view (it sits below the screen on phones),
  // flash it so the click has a visible result, and put the cursor on the first item.
  const navRef = useRef(null);
  const focusMenu = () => {
    const nav = navRef.current;
    nav?.scrollIntoView({ block: 'nearest', behavior: reduced() ? 'auto' : 'smooth' });
    nav?.classList.remove('flash');
    void nav?.offsetWidth;
    nav?.classList.add('flash');
    menuRefs.current[menu[0].id]?.focus({ preventScroll: true, focusVisible: true });
  };

  useEffect(() => {
    if (view !== 'home') {
      headRef.current?.focus({ preventScroll: true });
      if (window.innerWidth < 900) headRef.current?.scrollIntoView({ block: 'start', behavior: reduced() ? 'auto' : 'smooth' });
    }
    const m = [...menu, A11Y].find(x => x.id === view);
    document.title = m ? `${m.label} · ${contact.business}` : `${contact.business} · IT consulting by Aaron Daniels Jr.`;
  }, [view]);

  useEffect(() => {
    const on = e => {
      if (e.key !== 'Escape' || view === 'home') return;
      if (e.target.closest?.('input, textarea, select')) return; // never lose form text
      back();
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

  const cur = [...menu, A11Y].find(m => m.id === view);
  const panels = {
    playbook: <QuestsPanel go={go} />,
    highlights: <LogPanel />,
    gameplan: <RoutePanel go={go} />,
    fanmail: <GuildPanel />,
    stats: <PlayerPanel />,
    kickoff: <SavePanel preset={preset} key={preset} />,
    accessibility: <A11yPanel go={go} />,
  };

  return (
    <div className="game">
      <a className="skip" href="#screen">Skip to content</a>
      <header className="hud">
        <a className="logo" href="./" aria-label="Home" title="Home" onClick={e => { e.preventDefault(); back(); }}>
          <Sprite name="home" size={36} />
        </a>
        <nav className="hud-links" aria-label="Site">
          <button className="motion" aria-pressed={motion} onClick={() => setMotion(v => !v)}>
            Animations: {motion ? 'on' : 'off'}
          </button>
          <button className="btn btn-hot sm" onClick={() => go('kickoff')}>▶ Kick off a project</button>
        </nav>
      </header>

      <main className="stage">
        <section id="screen" tabIndex={-1} className={`screen ${view === 'home' ? 'is-home' : 'is-panel'}`} aria-label={cur ? cur.label : 'Home'}>
          {view === 'home' ? (
            <Home go={go} focusMenu={focusMenu} />
          ) : (
            <div className="panel">
              <div className="panel-head">
                <button className="btn btn-ghost sm" onClick={back}>◀ Back <small>Esc</small></button>
                <h1 ref={headRef} tabIndex={-1}>
                  <Sprite name={cur.icon} size={26} /> {cur.label}
                  <small>{cur.hint}</small>
                </h1>
              </div>
              {panels[view]}
            </div>
          )}
        </section>

        <nav ref={navRef} className="menu win" aria-label="Main menu" onKeyDown={onMenuKey}>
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
        <a href="#accessibility">Accessibility</a>
      </footer>
    </div>
  );
}
