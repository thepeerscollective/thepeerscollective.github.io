'use client';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { Lang } from '@/lib/projects';
import { tr, href } from '@/lib/i18n';
import { u, m } from '@/lib/u';
import { Confetti, Cursor, Grid12, LangSwitch, Rulers } from './bits';

type P = { x: number; y: number };
const BROKEN: P = { x: 2, y: -26 };
const ROT = -9;
const MBROKEN: P = { x: 10, y: 20 };
// kursory w hero: co odświeżenie jeden „normalny” i jeden „śmieszny”, za każdym razem inne
const CUR_NORMAL: [string, string][] = [
  ['café owner (already ordered)', 'właścicielka kawiarni (już zamówiła)'],
  ['a regular, third visit', 'stała klientka, trzecia wizyta'],
  ['the head chef (checking the menu)', 'szef kuchni (sprawdza menu)'],
  ['a dentist (between patients)', 'dentystka (między pacjentami)'],
  ['someone in the coffee queue', 'ktoś z kolejki po kawę'],
  ['someone opening their own place', 'ktoś, kto właśnie otwiera swoje miejsce'],
  ['a photographer (judging the light)', 'fotograf (ocenia światło)'],
  ['a wine bar owner (bookmarking it)', 'właściciel winiarni (zapisuje do ulubionych)'],
  ['the receptionist from the clinic next door', 'recepcjonistka z gabinetu obok'],
  ['a florist (5 am)', 'florystka (o 5 rano)'],
];
// niebieski kursor z dymkiem: [kto en, kto pl, przed en, przed pl, po en, po pl]
const CUR_TALK: string[][] = [
  ['you, yesterday', 'ty, wczoraj', "nope, can't leave it like this", 'nie no, tak nie może zostać', 'better already', 'i od razu lepiej'],
  ['kuba, just opened a bistro', 'kuba, właśnie otworzył bistro', 'i need one of these', 'potrzebuję takiej', 'saved in my notes', 'zapisane w notatkach'],
  ['the greengrocer lady', 'pani z warzywniaka', 'nice, but crooked', 'ładnie, ale krzywo', "now it's nice", 'no, teraz ładnie'],
  ['the print shop guy', 'pan z drukarni', 'crooked, fix it', 'krzywe, do poprawki', 'sending to print', 'idzie do druku'],
  ['your future client', 'twoja przyszła klientka', 'hmm', 'hmm', 'ok, writing an email', 'dobra, piszę maila'],
  ['font nerd', 'nerd od fontów', 'that kerning…', 'ten kerning…', 'thank you, honestly', 'dzięki, serio'],
  ['barista before opening', 'barista przed otwarciem', "machine's warming up", 'ekspres się grzeje', "machine's ready, so is the c", 'ekspres gotowy, c też'],
  ['owner with a 2016 wix site', 'właścicielka ze stroną na wixie z 2016', "that's my site, but good", 'to moja strona, tylko że dobra', 'deleting wix', 'usuwam wixa'],
  ['the client who\'ll "get back after the weekend"', 'klientka, która „wróci po weekendzie”', "i'll get back to you after the weekend", 'odezwę się po weekendzie', 'ok, today actually', 'dobra, jednak dziś'],
  ["the friend who'll do it for a beer", 'ziomek, który zrobi stronę za piwo', "i'll do it for a beer", 'zrobię ci to za piwo', "ok, i'll buy her the beer", 'dobra, to ja jej postawię piwo'],
  ['under construction since 2019', 'strona „w budowie” od 2019', 'mine still says "under construction"', 'u mnie dalej „strona w budowie”', "construction's over", 'budowa skończona'],
];
const CUR_FUNNY: [string, string][] = [
  ['your mom', 'twoja mama'],
  ['your ex (just checking)', 'twój ex (tylko sprawdza)'],
  ['your competitor (taking a screenshot)', 'konkurencja (robi screena)'],
  ['your mother-in-law (has notes)', 'teściowa (ma uwagi)'],
  ['a cat (sitting on the keyboard)', 'kot (siedzi na klawiaturze)'],
  ['you, a year from now (thanking yourself)', 'ty, za rok (dziękujesz sobie)'],
  ['a designer from 2009 (misses flash)', 'grafik z 2009 (tęskni za flashem)'],
  ['someone with 47 tabs open', 'ktoś z 47 otwartymi kartami'],
  ["a dog (can't read, likes it anyway)", 'pies (nie umie czytać, ale mu się podoba)'],
  ['your psychic (knew it)', 'twoja wróżka (wiedziała)'],
];

function useDrag(start: P, snap: number, onSnap: () => void, scaleVar: '--u' | '--m') {
  const [pos, setPos] = useState<P>(start);
  const [done, setDone] = useState(false);
  const [dragging, setDragging] = useState(false);
  const ref = useRef<{ sx: number; sy: number; px: number; py: number; k: number } | null>(null);
  const finish = useCallback(() => { setPos({ x: 0, y: 0 }); setDone(true); onSnap(); }, [onSnap]);
  const onDown = (e: React.PointerEvent) => {
    if (done) return;
    const k = parseFloat(getComputedStyle(document.documentElement).getPropertyValue(scaleVar)) || 1;
    (e.target as Element).setPointerCapture?.(e.pointerId);
    ref.current = { sx: e.clientX, sy: e.clientY, px: pos.x, py: pos.y, k: 1 / k };
    setDragging(true);
  };
  const onMove = (e: React.PointerEvent) => {
    const r = ref.current; if (!r) return;
    setPos({ x: r.px + (e.clientX - r.sx) * r.k, y: r.py + (e.clientY - r.sy) * r.k });
  };
  const onUp = () => {
    const r = ref.current; if (!r) return; ref.current = null; setDragging(false);
    setPos((p) => {
      const moved = Math.hypot(p.x - r.px, p.y - r.py) > 2;
      const n = moved ? p : { x: p.x * 0.45, y: p.y * 0.45 }; // a tap nudges it halfway
      if (Math.hypot(n.x, n.y) < snap) setTimeout(finish, 0);
      return n;
    });
  };
  const onKey = (e: React.KeyboardEvent) => {
    if (done) return;
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); finish(); return; }
    const step = e.shiftKey ? 10 : 2;
    const d: Record<string, P> = { ArrowLeft: { x: -step, y: 0 }, ArrowRight: { x: step, y: 0 }, ArrowUp: { x: 0, y: -step }, ArrowDown: { x: 0, y: step } };
    if (d[e.key]) { e.preventDefault(); setPos((p) => { const n = { x: p.x + d[e.key].x, y: p.y + d[e.key].y }; if (Math.hypot(n.x, n.y) < 3) setTimeout(finish, 0); return n; }); }
  };
  return { pos, done, dragging, finish, bind: { onPointerDown: onDown, onPointerMove: onMove, onPointerUp: onUp, onPointerCancel: onUp, onKeyDown: onKey } };
}

/** hero is cropped to one screen: top stays, middle moves up half the crop, bottom moves up the whole crop */
const vy = (y: number) => (y < 150 ? u(y) : y > 780 ? `calc(var(--u) * ${y} - var(--crop))` : `calc(var(--u) * ${y} - var(--crop) / 2)`);

export default function Hero({ lang }: { lang: Lang }) {
  const [phase, setPhase] = useState(0); // 0 broken · 1 c fixed · 2 dot round · 3 all done
  const [boom, setBoom] = useState(0);
  const onC = useCallback(() => { setPhase(1); setBoom((b) => b + 1); }, []);
  const c = useDrag(BROKEN, 12, onC, '--u');
  const cm = useDrag(MBROKEN, 10, onC, '--m');

  useEffect(() => { if (phase >= 1) { if (!c.done) c.finish(); if (!cm.done) cm.finish(); } }, [phase]); // eslint-disable-line

  const [pair, setPair] = useState(0);
  useEffect(() => {
    // one normal + one funny cursor, both change on every refresh
    let n = Math.floor(Math.random() * 100);
    try { n = (parseInt(localStorage.getItem('pc-cur-pair') || '-1', 10) + 1) % 100; localStorage.setItem('pc-cur-pair', String(n)); } catch {}
    setPair(n);
  }, []);
  const fixed = phase >= 1;
  const rotOf = (p: P, base: P) => ROT * Math.min(1, Math.hypot(p.x, p.y) / Math.hypot(base.x, base.y));

  return (
    <section className="hero" aria-label="peerscollective">
      <h1 className="sr">peerscollective, {tr(lang, 'tagline')}</h1>
      {/* ---------- desktop ---------- */}
      <div className="stage hero-d desk-only">
        <Rulers />
        <Grid12 rows={13} />
        <div className="abs guide-x" style={{ left: u(412), top: vy(24), height: u(876) }} aria-hidden />
        <div className="abs guide-y" style={{ left: u(24), top: vy(188), width: u(1416) }} aria-hidden />
        <div className="abs pinkmark" style={{ left: u(411), top: 0, width: u(2), height: u(24) }} aria-hidden />
        <div className="abs pinkmark" style={{ left: 0, top: vy(187), width: u(24), height: u(2) }} aria-hidden />
        <div className="abs coord" style={{ left: u(420), top: vy(196) }} aria-hidden>x 412  y 188</div>
        <TopNav lang={lang} />

        <div className="abs word" style={{ left: u(152), top: vy(300) }} aria-hidden>peer<span className="kern-s">s</span></div>
        <div
          className={'abs word cdrag' + (c.done ? ' ok' : '') + (c.dragging ? ' drag' : '')}
          style={{ left: u(549), top: vy(300), transform: `translate(${u(c.pos.x)}, ${u(c.pos.y)}) rotate(${c.done ? 0 : rotOf(c.pos, BROKEN)}deg)` }}
          role="button" tabIndex={0}
          aria-label={lang === 'en' ? 'the c is crooked. drag it into place, or press enter to fix it' : 'c jest krzywe. przeciągnij je na miejsce albo naciśnij enter'}
          {...c.bind}
        >
          c
          {!c.done && (
            <span className="sel" aria-hidden>
              {[[0, 0], [50, 0], [100, 0], [0, 50], [100, 50], [0, 100], [50, 100], [100, 100]].map(([x, y]) => <i key={x + '-' + y} style={{ left: x + '%', top: y + '%' }} />)}
              <b className="ctag">{tr(lang, 'ctag')}</b>
            </span>
          )}
        </div>
        <div className="abs word" style={{ left: u(fixed ? 629 : 634), top: vy(300), transition: 'left .4s' }} aria-hidden>ollective</div>

        {!fixed && (
          <>
            <svg className="abs" style={{ left: u(676), top: vy(554), width: u(72), height: u(82), overflow: 'visible' }} viewBox="0 0 72 82" aria-hidden>
              <path d="M66 78 C 50 50, 30 30, 6 6" fill="none" stroke="#ff3b30" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M6 6 L 8 22 M6 6 L 21 9" fill="none" stroke="#ff3b30" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
            <Cursor fy={vy} x={505} y={600} color="#ff4fa0" label="karina" />
          </>
        )}
        <Cursor fy={vy} x={fixed ? 640 : 1080} y={fixed ? 740 : 600} color="#ffd84f" label={CUR_NORMAL[pair % CUR_NORMAL.length][lang === 'en' ? 0 : 1]} style={{ animation: 'drift 7s ease-in-out infinite alternate', transition: 'left 1.2s, top 1.2s' }} />
        <Cursor fy={vy} x={fixed ? 1000 : 1040} y={fixed ? 190 : 250} color="#fff4e2" label={CUR_FUNNY[(pair * 3 + 1) % CUR_FUNNY.length][lang === 'en' ? 0 : 1]} style={{ animation: 'drift 9s ease-in-out -3s infinite alternate', transition: 'left 1.2s, top 1.2s' }} />
        <Cursor fy={vy} x={fixed ? 311 : 240} y={fixed ? 717 : 640} color="#7cc4ff" label={CUR_TALK[(pair * 7 + 2) % CUR_TALK.length][lang === 'en' ? 0 : 1]} bubble={CUR_TALK[(pair * 7 + 2) % CUR_TALK.length][(fixed ? 4 : 2) + (lang === 'en' ? 0 : 1)]} style={{ transition: 'left 1.2s, top 1.2s' }} />

        <div className="abs bug" style={{ left: u(fixed ? 1000 : 733), top: vy(fixed ? 640 : 635), fontSize: u(fixed ? 32 : 40), transition: 'left .6s, top .6s, font-size .6s' }}><Strike lang={lang} on={fixed} /></div>
        {fixed && (
          <>
            <Confetti on key={'c' + boom} />
            <p className="abs subline" style={{ left: 0, width: '100%', top: vy(560) }}>
              {tr(lang, 'tagline')}
              .
            </p>
            <p className="abs madeby" style={{ left: 0, width: '100%', top: vy(622) }}>{tr(lang, 'made_by')}</p>
          </>
        )}
        {!fixed && (
          <>
            <p className="abs small dimtxt" style={{ left: u(48), top: vy(840) }}>{tr(lang, 'drag')}</p>
            <p className="abs small dimtxt" style={{ left: u(1330), top: vy(840) }}>{tr(lang, 'now')}</p>
          </>
        )}
      </div>

      {/* ---------- phone ---------- */}
      <div className="hero-m mob-only">
        <div className="mruler" aria-hidden />
        <div className="mgrid" aria-hidden>{[16, 112, 208, 304].map((x) => <i key={x} style={{ left: m(x) }} />)}</div>
        <header className="mh-top">
          <p className="mtop">{tr(lang, 'topline')}</p>
          <LangSwitch lang={lang} className="mlang" />
          <MobMenu lang={lang} />
        </header>
        <div className="mh-mid">
          <div className="mh-words">
            <span className="mword" aria-hidden>peer<span className="kern-s">s</span></span>
            <span className="mword mline2">
              <span
                className={'cdrag' + (cm.done ? ' ok' : '') + (cm.dragging ? ' drag' : '')}
                style={{ transform: `translate(${m(cm.pos.x)}, ${m(cm.pos.y)}) rotate(${cm.done ? 0 : rotOf(cm.pos, MBROKEN) * 1.6}deg)` }}
                role="button" tabIndex={0} aria-label={lang === 'en' ? 'the c is crooked. drag it, or press enter' : 'c jest krzywe. przeciągnij je albo naciśnij enter'}
                {...cm.bind}
              >
                c
                {!cm.done && <span className="sel" aria-hidden>{[[0, 0], [50, 0], [100, 0], [0, 50], [100, 50], [0, 100], [50, 100], [100, 100]].map(([x, y]) => <i key={x + '-' + y} style={{ left: x + '%', top: y + '%' }} />)}</span>}
              </span>
              <span aria-hidden>ollective</span>
            </span>
          </div>
          <div className={'mh-bug' + (fixed ? ' done' : '')}><Strike lang={lang} on={fixed} /></div>
          {fixed && (
            <div className="mh-after">
              <p className="msub">{tr(lang, 'tagline')}.</p>
              <p className="mmade">{tr(lang, 'made_by')}</p>
            </div>
          )}
          {fixed && <Confetti on f={m} scaleX={0.27} key={'mc' + boom} />}
        </div>
        <p className="mdim mh-hint">{fixed ? '' : tr(lang, 'drag_m')}</p>
      </div>
    </section>
  );
}

/** the red note: after the fix it gets crossed out and corrected by hand */
function Strike({ lang, on }: { lang: Lang; on: boolean }) {
  const lines = tr(lang, 'bugging').split('\n');
  return (
    <div className={'hand strike' + (on ? ' on' : '')}>
      {lines.map((l, i) => <span key={i} className="st-old" style={{ transitionDelay: `${i * 0.25}s` }}>{l}</span>)}
      <span className="st-new" aria-hidden={!on}>{tr(lang, 'better')}</span>
    </div>
  );
}

function TopNav({ lang }: { lang: Lang }) {
  return (
    <>
      <p className="abs topline" style={{ left: u(48), top: u(40) }}>{tr(lang, 'topline')}</p>
      <nav className="abs topnav" style={{ right: u(48), top: u(40) }} aria-label="menu">
        <a href="#work">{tr(lang, 'nav_work')}</a>
        <Link href={href(lang, '/about/')}>{tr(lang, 'nav_about')}</Link>
        <Link href={href(lang, '/offer/')}>{tr(lang, 'nav_export')}</Link>
        <LangSwitch lang={lang} className="" />
      </nav>
    </>
  );
}

export function MobMenu({ lang, color }: { lang: Lang; color?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button className="mmenu" style={{ color }} onClick={() => setOpen(true)} aria-expanded={open}>menu</button>
      {open && (
        <div className="msheet" role="dialog" aria-label="menu">
          <button className="mclose" onClick={() => setOpen(false)}>{tr(lang, 'close')} ×</button>
          <Link href={href(lang, '/') + '#work'} onClick={() => setOpen(false)}>{tr(lang, 'nav_work')}</Link>
          <Link href={href(lang, '/about/')}>{tr(lang, 'nav_about')}</Link>
          <Link href={href(lang, '/offer/')}>{tr(lang, 'nav_offer')}</Link>
          <Link href={href(lang, '/contact/')}>{tr(lang, 'nav_contact')}</Link>
          <LangSwitch lang={lang} className="mlang2" />
        </div>
      )}
    </>
  );
}
