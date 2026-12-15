import { useEffect, useRef, useState, type ReactNode } from 'react';
import { profile, stats, pillars, projects, timeline, skills, judgeDemo, type Category } from './data';
import './App.css';

/* ---------- small hooks ---------- */
function useInView<T extends HTMLElement>(threshold = 0.25) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting || e.boundingClientRect.top < 0) { setSeen(true); io.disconnect(); }
    }, { threshold, rootMargin: '0px 0px -40px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen] as const;
}

function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const [ref, seen] = useInView<HTMLDivElement>(0);
  return <div ref={ref} className={`reveal ${seen ? 'in' : ''} ${className}`}>{children}</div>;
}

/* ---------- icons ---------- */
function Icon({ name }: { name: string }) {
  const p = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true };
  switch (name) {
    case 'spark': return <svg {...p}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" /></svg>;
    case 'gear': return <svg {...p}><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" /></svg>;
    case 'layers': return <svg {...p}><path d="m12 2 10 5-10 5L2 7l10-5z" /><path d="m2 17 10 5 10-5M2 12l10 5 10-5" /></svg>;
    case 'check': return <svg {...p}><path d="M20 6 9 17l-5-5" /></svg>;
    case 'sun': return <svg {...p}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>;
    case 'moon': return <svg {...p}><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>;
    case 'download': return <svg {...p}><path d="M12 3v12M7 10l5 5 5-5M5 21h14" /></svg>;
    case 'mail': return <svg {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>;
    case 'linkedin': return <svg {...p}><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" /></svg>;
    case 'github': return <svg {...p}><path d="M9 19c-4 1.5-4-2-6-2.5m12 5v-3.5a3 3 0 0 0-.9-2.3c3-.3 6-1.5 6-6.5a5 5 0 0 0-1.4-3.5 4.6 4.6 0 0 0-.1-3.5s-1.1-.3-3.6 1.4a12.4 12.4 0 0 0-6.5 0C6.1 2.4 5 2.7 5 2.7a4.6 4.6 0 0 0-.1 3.5A5 5 0 0 0 3.5 9.7c0 5 3 6.2 6 6.5a3 3 0 0 0-.9 2.3V22" /></svg>;
    case 'copy': return <svg {...p}><rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15V5a2 2 0 0 1 2-2h10" /></svg>;
    case 'menu': return <svg {...p}><path d="M4 7h16M4 12h16M4 17h16" /></svg>;
    default: return null;
  }
}

/* ---------- sections ---------- */
const NAV = [
  ['about', 'What I do'],
  ['demo', 'Live demo'],
  ['projects', 'Projects'],
  ['experience', 'Experience'],
  ['skills', 'Skills'],
  ['contact', 'Contact'],
];

function Header({ theme, toggle }: { theme: string; toggle: () => void }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="wrap header-row">
        <a href="#top" className="logo" aria-label="Duraivel D, back to top"><span className="logo-mark">DD</span><span className="logo-text">Duraivel D</span></a>
        <nav className={`nav ${open ? 'open' : ''}`} aria-label="Main">
          {NAV.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <button className="icon-btn" onClick={toggle} aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} data-testid="theme-toggle">
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          </button>
          <button className="icon-btn menu-btn" onClick={() => setOpen(!open)} aria-label="Open menu" aria-expanded={open} data-testid="menu-toggle"><Icon name="menu" /></button>
        </div>
      </div>
    </header>
  );
}

function Rotator() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % profile.rotating.length), 2400);
    return () => clearInterval(t);
  }, []);
  return <span className="rotator" key={i} data-testid="rotator">{profile.rotating[i]}</span>;
}

function Counter({ value, suffix, start }: { value: number; suffix: string; start: boolean }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!start) return;
    const t0 = performance.now();
    const dur = 1400;
    let raf = 0;
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / dur);
      setN(Math.round(value * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [start, value]);
  return <>{n.toLocaleString('en-IN')}{suffix}</>;
}

function Pipeline() {
  const steps = [['UI', 'React · TS'], ['API', 'REST · pytest'], ['Agent', 'MCP tools'], ['Judge', 'Bedrock']];
  return (
    <div className="pipeline" aria-label="I check quality at every layer: UI, API, agent and LLM judge">
      {steps.map(([a, b], i) => (
        <div className="pipe-step" key={a} style={{ animationDelay: `${i * 0.6}s` }}>
          <span className="pipe-check"><Icon name="check" /></span>
          <strong>{a}</strong>
          <small>{b}</small>
        </div>
      ))}
    </div>
  );
}

function Hero() {
  const [ref, seen] = useInView<HTMLDivElement>(0.2);
  return (
    <section id="top" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">SDET · Builder &amp; tester of AI products</p>
          <h1>Hi, I'm Duraivel. <span className="grad">I build and test AI products end to end.</span></h1>
          <p className="lead">From the React UI to the LLM's answer. Right now I'm working on <Rotator /></p>
          <div className="cta">
            <a className="btn primary" href={profile.resume} download data-testid="resume-btn"><Icon name="download" /> Download resume</a>
            <a className="btn ghost" href="#contact">Get in touch</a>
          </div>
          <div className="socials">
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github" /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email"><Icon name="mail" /></a>
            <span className="loc">{profile.location} · Open to SDET, AI QA & React roles</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="photo-ring"><img src={profile.photo} alt="Portrait of Duraivel D" width="240" height="240" /></div>
          <Pipeline />
        </div>
      </div>
      <div className="wrap">
        <div className="stats" ref={ref} data-testid="stats">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <strong><Counter value={s.value} suffix={s.suffix} start={seen} /></strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <Reveal><p className="eyebrow">What I do</p><h2>Quality at every layer of an AI product</h2></Reveal>
        <div className="pillars">
          {pillars.map((p) => (
            <Reveal key={p.id} className="card pillar">
              <span className="pillar-icon"><Icon name={p.icon} /></span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <div className="tags">{p.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function JudgeDemo() {
  const [pick, setPick] = useState(judgeDemo.answers[1].id);
  const [run, setRun] = useState(0);
  const [done, setDone] = useState(false);
  const ans = judgeDemo.answers.find((a) => a.id === pick)!;
  useEffect(() => {
    if (!run) return;
    setDone(false);
    const t = setTimeout(() => setDone(true), 900);
    return () => clearTimeout(t);
  }, [run, pick]);
  return (
    <section id="demo" className="section alt">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Try it · LLM-as-a-Judge</p>
          <h2>How I catch an AI that makes things up</h2>
          <p className="sub">Pick an AI answer and run the judge. It scores the answer against the source context using a rubric, the same approach I use on real projects. <em>Sample data, made up for this demo.</em></p>
        </Reveal>
        <div className="demo card">
          <div className="demo-left">
            <div className="ctx"><small>User question</small><p>{judgeDemo.question}</p></div>
            <div className="ctx"><small>Source context</small><p>{judgeDemo.context}</p></div>
            <div className="answers" role="radiogroup" aria-label="AI answers">
              {judgeDemo.answers.map((a) => (
                <button key={a.id} role="radio" aria-checked={pick === a.id} className={`answer ${pick === a.id ? 'on' : ''}`} onClick={() => { setPick(a.id); setDone(false); setRun(0); }} data-testid={`answer-${a.id}`}>
                  <small>{a.label}</small>{a.text}
                </button>
              ))}
            </div>
            <button className="btn primary" onClick={() => setRun((r) => r + 1)} data-testid="run-judge">Run the judge</button>
          </div>
          <div className="demo-right" aria-live="polite">
            {!run && <p className="placeholder">Pick an answer, then press <strong>Run the judge</strong>.</p>}
            {run > 0 && !done && <p className="placeholder pulse">Scoring against the rubric…</p>}
            {run > 0 && done && (
              <div data-testid="judge-result">
                <div className={`verdict ${ans.verdict === 'PASS' ? 'pass' : 'fail'}`} data-testid="verdict">{ans.verdict}</div>
                {Object.entries(ans.scores).map(([k, v]) => (
                  <div className="score" key={k}>
                    <div className="score-top"><span>{k}</span><span>{v} / 5</span></div>
                    <div className="bar"><i style={{ width: `${v * 20}%` }} className={v >= 4 ? 'good' : v >= 3 ? 'mid' : 'bad'} /></div>
                  </div>
                ))}
                <p className="reason"><strong>Judge's reasoning:</strong> {ans.reason}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const cats: ('All' | Category)[] = ['All', 'AI Quality', 'Automation', 'Front End'];
  const [f, setF] = useState<'All' | Category>('All');
  const list = projects.filter((p) => f === 'All' || p.categories.includes(f));
  return (
    <section id="projects" className="section">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Selected work</p>
          <h2>Projects</h2>
          <p className="sub">Client work, described without confidential names or code.</p>
        </Reveal>
        <div className="filters" role="group" aria-label="Filter projects">
          {cats.map((c) => <button key={c} className={`chip ${f === c ? 'on' : ''}`} aria-pressed={f === c} onClick={() => setF(c)} data-testid={`filter-${c}`}>{c}</button>)}
        </div>
        <div className="projects" data-testid="project-list">
          {list.map((p) => (
            <article className="card project" key={p.title} data-testid="project-card">
              <div className="project-head">
                <div><small>{p.domain}</small><h3>{p.title}</h3></div>
                <div className="metric"><strong>{p.metric.value}</strong><span>{p.metric.label}</span></div>
              </div>
              <p>{p.summary}</p>
              <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
              <div className="tags">{p.stack.map((t) => <span key={t} className="tag">{t}</span>)}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section alt">
      <div className="wrap">
        <Reveal><p className="eyebrow">Journey</p><h2>Experience & education</h2></Reveal>
        <ol className="timeline">
          {timeline.map((t) => (
            <li key={t.title}>
              <Reveal>
                <span className="when">{t.when}</span>
                <h3>{t.title}</h3>
                <p className="org">{t.org}</p>
                <p>{t.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <Reveal><p className="eyebrow">Toolbox</p><h2>Skills</h2></Reveal>
        <div className="skills">
          {skills.map((s) => (
            <Reveal key={s.group} className="card skill">
              <h3>{s.group}</h3>
              <div className="tags">{s.items.map((t) => <span key={t} className="tag">{t}</span>)}</div>
            </Reveal>
          ))}
        </div>
        <Reveal className="tested card">
          <span className="pillar-icon"><Icon name="check" /></span>
          <div>
            <h3>This site is tested, too</h3>
            <p>Built with React, TypeScript and Vite, and covered by Playwright end-to-end tests that run on GitHub Actions for every push: navigation, the judge demo, project filters, dark mode, mobile layout and accessibility basics.</p>
          </div>
          <a className="btn ghost" href={`${profile.github}/portfolio/actions`} target="_blank" rel="noreferrer">See test runs</a>
        </Reveal>
      </div>
    </section>
  );
}

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      const t = document.createElement('textarea');
      t.value = profile.email;
      document.body.appendChild(t);
      t.select();
      try { document.execCommand('copy'); } catch { /* ignore */ }
      t.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button className="btn ghost" onClick={copy} data-testid="copy-email" aria-live="polite">
      <Icon name={copied ? 'check' : 'copy'} /> {copied ? 'Copied ✓' : 'Copy email'}
    </button>
  );
}

function Contact() {
  return (
    <section id="contact" className="section alt">
      <div className="wrap contact">
        <Reveal>
          <p className="eyebrow">Contact</p>
          <h2>Looking for an engineer who can build it and break it?</h2>
          <p className="sub">I'm open to SDET, AI Quality Engineering and React developer roles. The fastest way to reach me is email or LinkedIn.</p>
          <div className="cta center">
            <a className="btn primary" href={`mailto:${profile.email}`} data-testid="email-btn"><Icon name="mail" /> {profile.email}</a>
            <CopyEmail />
            <a className="btn ghost" href={profile.linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin" /> LinkedIn</a>
            <a className="btn ghost" href={profile.resume} download><Icon name="download" /> Resume</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function App() {
  const [theme, setTheme] = useState<string>(() => {
    try { return localStorage.getItem('theme') || 'dark'; } catch { return 'dark'; }
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('theme', theme); } catch { /* ignore */ }
  }, [theme]);
  return (
    <>
      <a className="skip" href="#about">Skip to content</a>
      <Header theme={theme} toggle={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
      <main>
        <Hero />
        <About />
        <JudgeDemo />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <footer className="footer"><div className="wrap">© 2026 Duraivel D · Built with React, TypeScript & Vite · Tested with Playwright</div></footer>
    </>
  );
}
