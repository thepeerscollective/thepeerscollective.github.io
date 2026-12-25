'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { Lang } from '@/lib/projects';
import { L, href, tr } from '@/lib/i18n';
import { LangSwitch } from './bits';
import SiteBar from './SiteBar';
import { CURS, money, useCur } from '@/lib/prices';

type R = { n: string; t: [string, string]; s: [string, string]; lines: [string, string][]; total: string; time: [string, string]; badge?: boolean };
const RECEIPTS: R[] = [
  {
    n: '01', t: ['the starter', 'przystawka'], s: ['design + code, made for you', 'projekt + kod, szyte na miarę'],
    lines: [['design in figma first. you approve', 'najpierw projekt w figmie do akceptacji'], ['interactions + details made for you', 'animacje i detale szyte na miarę'], ['up to 5 pages, mobile, EN + PL', 'do 5 podstron, wersja na telefon, PL + EN'], ['a panel: edit menu, prices, photos', 'panel: menu, ceny i zdjęcia zmieniasz samodzielnie'], ['google basics + business profile', 'podstawy seo + wizytówka w google'], ['help with domain + hosting', 'pomoc z domeną i hostingiem'], ['30 days of fixes + 30 min training', '30 dni poprawek + 30 min szkolenia']],
    total: 'starter', time: ['2-4 weeks', '2-4 tyg.'],
  },
  {
    n: '02', t: ['the main course', 'danie główne'], s: ['brand + website', 'marka + strona'],
    lines: [['everything in the starter', 'wszystko z przystawki'], ['logo, colours, type, mini brand book', 'logo, kolory, fonty, mini księga marki'], ['print: menu + QR menu, cards, stickers', 'druk: menu + QR, wizytówki, naklejki'], ['packaging: box, cup, bag', 'opakowania: pudełko, kubek, torba'], ['social files: avatar, covers', 'grafiki do social mediów: awatar, okładki']],
    total: 'main', time: ['3-6 weeks', '3-6 tyg.'],
  },
  {
    n: '03', t: ['the tasting menu', 'menu degustacyjne'], s: ['brand + website + feed', 'marka + strona + feed'],
    lines: [['everything in the main course', 'wszystko z dania głównego'], ['photo shoot art direction', 'art direction sesji zdjęciowej'], ['first 9 posts + post/story templates', '9 pierwszych postów + szablony'], ['2 animations for launch', '2 animacje na start'], ['launch texts + launch plan', 'teksty i plan na start']],
    total: 'tasting', time: ['6-8 weeks', '6-8 tyg.'],
  },
];
const ADDONS: [string, string, string, string][] = [
  ['the feed, monthly', 'prowadzenie instagrama co miesiąc', 'feed', '/m'],
  ['a photo shoot', 'sesja zdjęciowa', 'shoot', ''],
  ['website texts, EN / PL', 'teksty na stronę, PL / EN', 'texts', ''],
  ['another language or page', 'kolejny język albo podstrona', 'page', ''],
  ['online booking (yours or linked)', 'rezerwacje online (własne lub podpięte)', 'booking', '='],
  ['online orders / small shop', 'zamówienia online / mały sklep', 'shop', ''],
  ['care after launch', 'opieka po starcie', 'care', '/m'],
  ['social animations', 'animacje do social mediów', 'anim', ''],
  ['merch', 'merch', 'merch', ''],
  ['sign / shop window', 'szyld / witryna', 'sign', ''],
  ['express mode', 'tryb ekspresowy', '+20%', 'x'],
];
const STEPS: [string, string, string, string, string, string][] = [
  ['brief', 'brief', 'we talk for 15 minutes, over coffee or a call.', 'gadamy 15 minut, przy kawie albo przez telefon.', '15 min', '15 min'],
  ['figma', 'figma', 'we design everything in figma. you approve before any code.', 'projektujemy wszystko w figmie. akceptujesz, zanim powstanie kod.', '1-2 weeks', '1-2 tyg.'],
  ['build', 'kodowanie', 'we code it. you get a live link to click through.', 'kodujemy. dostajesz link, żeby wszystko przeklikać.', '1-3 weeks', '1-3 tyg.'],
  ['launch', 'premiera', 'it goes live. 30 days of fixes, on us.', 'strona startuje. 30 dni poprawek na nasz koszt.', 'day one + 30 days', 'dzień zero + 30 dni'],
];
const FAQ: [string, string, string, string][] = [
  ['how much does it really cost?', 'ile to naprawdę kosztuje?', '"from" is the smallest scope. more pages, a shop, booking or extra packaging push it up. you get the exact price after the brief. 3 rounds of changes are always included. can\'t afford it? we trade, or you pay what you can (below).', '„od” to najmniejszy zakres. cenę podnoszą: więcej podstron, sklep, rezerwacje, dodatkowe opakowania. dokładną kwotę dostajesz po briefie. 3 rundy poprawek są zawsze w cenie. nie stać cię? jest barter albo „płać, ile możesz” (niżej).'],
  ['can I change the menu, prices and photos myself?', 'czy mogę samodzielnie zmieniać menu, ceny i zdjęcia?', 'yes. you get a simple panel. change it in a minute, no need to call us.', 'tak. dostajesz prosty panel. zmieniasz w minutę, bez dzwonienia do nas.'],
  ['do I need photos, a logo and texts?', 'muszę mieć zdjęcia, logo i teksty?', 'no. if you have them, we use them. if not, we make them (the main course, the tasting menu, or add-ons).', 'nie. jak masz, używamy. jak nie, robimy (danie główne, menu degustacyjne albo dodatki).'],
  ['how does payment work?', 'jak wygląda płatność?', '50% to start, 50% before the site goes live.', '50% na start, 50% przed publikacją strony.'],
  ["what if I don't like the design?", 'co, jeśli projekt mi się nie spodoba?', 'you get 3 rounds of changes in figma. you approve before we code, so no surprises.', 'masz 3 rundy poprawek w figmie. akceptujesz, zanim zakodujemy, więc nie ma niespodzianek.'],
  ['will the site show up on google?', 'czy strona będzie w google?', 'yes. we set up the seo basics and your google business profile. nobody honest promises the #1 spot.', 'tak. ustawiamy podstawy seo i wizytówkę google. nikt uczciwy nie obiecuje 1. miejsca.'],
  ['who owns the site and the domain?', 'kto jest właścicielem strony i domeny?', 'you. the domain is in your name, and after payment all files are yours.', 'ty. domena jest na ciebie, a po zapłacie wszystkie pliki są twoje.'],
  ['how does trading work?', 'jak działa barter?', 'you pay with what you make: dinners, vouchers, services. we agree it in the brief.', 'płacisz tym, co robisz: kolacjami, bonami, usługami. ustalamy to w briefie.'],
  ['who can pay what they can?', 'dla kogo jest „płać, ile możesz”?', "anyone who can't afford the full price. pay what you can, even {pwyc} helps. you get a simpler site, made in between bigger projects, so it takes a bit longer.", 'każdy, kogo nie stać na pełną cenę. płacisz, ile możesz, nawet {pwyc} pomoże. dostajesz prostszą stronę, którą robimy pomiędzy większymi projektami, więc poczekasz trochę dłużej.'],
];
const COUPONS: [string, string, string, string, number][] = [
  ['restaurant / café', 'restauracja / kawiarnia', 'dinner for two,\n1-2 times a month', 'kolacja dla dwojga,\n1-2 razy w miesiącu', -1],
  ['shop', 'sklep', 'a voucher for\nyour shop', 'bon na zakupy\nw twoim sklepie', 1],
  ['salon / studio', 'salon / studio', 'cuts, nails or treatments\nfor the team', 'strzyżenie, paznokcie\nalbo zabiegi dla ekipy', 0],
  ['something else', 'coś innego', "tell us what you've got", 'powiedz, co masz', 1],
];

export default function Offer({ lang }: { lang: Lang }) {
  const T = (a: [string, string] | readonly [string, string]) => (lang === 'en' ? a[0] : a[1]);
  const [cur, setCur] = useCur(lang);
  const from = (k: string) => L(lang, 'from ', 'od ') + money(cur, k);
  const addon = (k: string, m: string) => {
    if (m === 'x') return k;
    const v = m === '=' ? money(cur, k) : from(k);
    return m === '/m' ? v + L(lang, ' / month', ' / mies.') : v;
  };
  const [faq, setFaq] = useState<number | null>(0);
  const ref = useRef<HTMLDivElement>(null);
  const [printed, setPrinted] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver((e) => { if (e[0].isIntersecting) { setPrinted(true); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(el); return () => io.disconnect();
  }, []);

  return (
    <main className="offer page" id="top">
      <SiteBar lang={lang} on="offer" />
      <div className="pg-in">
        <h1 className="serif of-h">{L(lang, 'the menu.', 'menu.')}</h1>
        <p className="of-sub pre">{L(lang, 'three ways to work with us. prices start here, the exact quote comes after the brief.\neverything we earn right now goes to my mom\'s home renovation.', 'trzy opcje do wyboru. ceny to punkt wyjścia, dokładną wycenę dostajesz po rozmowie.\nkażda złotówka, którą teraz zarobię, idzie na remont domu mojej mamy.')}</p>

        <div className="cur-sw" role="group" aria-label={L(lang, 'currency', 'waluta')}>
          {CURS.map((c) => <button key={c.id} type="button" className={cur === c.id ? 'on' : ''} aria-pressed={cur === c.id} onClick={() => setCur(c.id)}>{c.sign}</button>)}
        </div>

        <div className={'rcpts' + (printed ? ' printed' : '')} ref={ref}>
          {RECEIPTS.map((r, i) => (
            <Link key={r.n} href={href(lang, '/contact/') + `?pkg=${r.n}`} className="rcpt" style={{ animationDelay: `${i * 0.35}s` }} aria-label={`${T(r.t)}, ${from(r.total)}`}>
              <span className="rc-brand">peerscollective</span>
              <span className="rc-order">{L(lang, `order nº ${r.n}     table ${i + 1}`, `zamówienie nr ${r.n}     stolik ${i + 1}`)}</span>
              <span className="rc-dash" />
              <span className="serif rc-t">{T(r.t)}</span>
              <span className="rc-s">{T(r.s)}</span>
              <ul>{r.lines.map((l, j) => <li key={j}><span>1 x&nbsp; {T(l)}</span><b>✓</b></li>)}</ul>
              <span className="rc-dash" />
              <span className="rc-tot"><b>{L(lang, 'TOTAL', 'RAZEM')}</b><b>{from(r.total)}</b></span>
              <span className="rc-time"><span>{L(lang, 'time', 'czas')}</span><span>{T(r.time)}</span></span>
              <span className="rc-bar" aria-hidden>||| || ||| | || |||| |</span>
              <span className="rc-thx">{L(lang, "thank you ♡ it all goes to mom's home renovation", 'dziękujemy ♡ wszystko idzie na remont domu mamy')}</span>
            </Link>
          ))}
        </div>

        <div className="of-head">
          <h2 className="serif of-h2">{L(lang, 'anything else with that?', 'coś do tego?')}</h2>
          <span className="hand of-aside">{L(lang, 'each one can be added later,\nafter launch too', 'każdy możesz dobrać później,\nteż po starcie strony')}</span>
        </div>
        <ul className="addons">{ADDONS.map((a, i) => <li key={i}><span>+ {lang === 'en' ? a[0] : a[1]}</span><span>{addon(a[2], a[3])}</span></li>)}</ul>

        <div className="of-head">
          <h2 className="serif of-h2">{L(lang, 'from coffee to launch', 'od kawy do premiery')}</h2>
          <span className="hand of-aside">{L(lang, 'the starter takes 2-4 weeks,\nthe tasting menu up to 8', 'przystawka to 2-4 tygodnie,\nmenu degustacyjne do 8')}</span>
        </div>
        <ol className="steps">{STEPS.map((s, i) => <li key={i}><span className="st-t">{lang === 'en' ? s[4] : s[5]}</span><b className="serif">{lang === 'en' ? s[0] : s[1]}</b><p>{lang === 'en' ? s[2] : s[3]}</p></li>)}</ol>

        <div className="of-head">
          <h2 className="serif of-h2">{L(lang, 'asked at the counter', 'pytania przy ladzie')}</h2>
        </div>
        <div className="faq">
          {FAQ.map((q, i) => (
            <div key={i} className={faq === i ? 'on' : ''}>
              <button onClick={() => setFaq(faq === i ? null : i)} aria-expanded={faq === i}>{faq === i ? '−' : '+'} {lang === 'en' ? q[0] : q[1]}</button>
              {faq === i && <p>{(lang === 'en' ? q[2] : q[3]).replace('{pwyc}', money(cur, 'pwyc'))}</p>}
            </div>
          ))}
        </div>

        <h2 className="serif of-trade">{L(lang, "can't afford us? let's trade.", 'nie stać cię? wymieńmy się.')}</h2>
        <p className="of-sub">{L(lang, "we take part of the fee in kind. you keep your cash, we get something we'd buy anyway.", 'część ceny bierzemy w naturze. ty zostajesz z gotówką, my dostajemy coś, co i tak byśmy kupiły.')}</p>
        <div className="coupons">
          {COUPONS.map((c, i) => (
            <Link key={i} href={href(lang, '/contact/') + '?pkg=trade'} className={'coupon' + (i === COUPONS.length - 1 ? ' blank' : '')}>
              <span className="cp-k">{lang === 'en' ? c[0] : c[1]}</span>
              <span className="serif cp-v pre">{lang === 'en' ? c[2] : c[3]}</span>
            </Link>
          ))}
        </div>
        <div className="of-trade-row">
          <Link href={href(lang, '/contact/') + '?pkg=trade'} className="of-propose">{L(lang, 'propose a trade →', 'zaproponuj wymianę →')}</Link>
          <span className="hand">{L(lang, 'restaurant = we eat there. shop = we shop there. simple.', 'gastro = jemy u was. sklep = kupujemy u was. proste.')}</span>
        </div>
        <div className="of-cta">
          <Link href={href(lang, '/contact/')} className="btn-pink">{L(lang, 'build your brief →', 'zamów przy ladzie →')}</Link>
          <span>{L(lang, 'too much right now? trade with us, or pay what you can.', 'za dużo na teraz? wymień się z nami albo płać, ile możesz.')}</span>
        </div>
      </div>
      <span className="sr">{tr(lang, 'nav_offer')}</span>
    </main>
  );
}
