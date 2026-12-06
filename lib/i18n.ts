import type { Lang } from './projects';

const d = {
  // jedno zdanie, które mówi, co robisz i dla kogo (stopka, google, chatgpt)
  pitch: ['websites, brands, instagram and photo shoots for businesses that don\'t want to look like everyone else. web design, brand identity, instagram management and shoot art direction for restaurants, cafés, beauty salons, clinics, law firms, hotels, shops, personal brands and any business that wants to stand out. kraków, all of poland and remote.', 'strony, marki, instagram i sesje zdjęciowe dla firm, które nie chcą wyglądać jak wszyscy. projektowanie stron internetowych, identyfikacja wizualna, prowadzenie instagrama i art direction sesji dla restauracji, kawiarni, salonów beauty, gabinetów, kancelarii, hoteli, sklepów, marek osobistych i każdej firmy, która chce się wyróżnić. kraków, cała polska i zdalnie.'],
  pitch_short: ['websites, brands, instagram and photo shoots for businesses that don\'t want to look like everyone else. kraków and remote.', 'strony, marki, instagram i sesje zdjęciowe dla firm, które nie chcą wyglądać jak wszyscy. kraków i zdalnie.'],
  tagline: ['web design & creative direction', 'projektowanie stron i creative direction'],
  // wolne miejsca: zmieniasz liczbę i miesiąc tutaj
  topline: ['december: 2 open spots', 'grudzień: 2 wolne miejsca'],
  nav_work: ['work', 'projekty'],
  nav_about: ['about', 'o mnie'],
  nav_offer: ['offer', 'oferta'],
  nav_contact: ['contact', 'kontakt'],
  nav_export: ['offer', 'oferta'],
  lang: ['EN / PL', 'PL / EN'],
  // hero
  bugging: ['this is bugging me.\nfix it?', 'to mnie wkurza.\npoprawisz?'],
  love: ['love this', 'okej, love this'],
  better: ['better.', 'lepiej.'],
  drag: ['↖ drag the c until it sits right', '↖ przesuń c na swoje miejsce'],
  drag_m: ['↖ drag the c until it sits right', '↖ przesuń c na miejsce'],
  now: ['v12, now', 'v12, teraz'],
  ctag: ['c: 1px off, rotate −9°', 'c: krzywo o 1 px, obrót −9°'],
  made_by: ['made by karina', 'projektuje i koduje karina'],
  scroll: ['scroll to zoom in ↓', 'przewiń, żeby przybliżyć ↓'],
  satisfying: ['ok that was satisfying', 'okej, to było satisfying'],
  dot_tag: ['.: 14px off, baseline +16', '.: 14 px obok, linia bazowa +16'],
  wait_now: ['ok wait. now this.', 'czekaj. teraz to.'],
  skip: ['skip, i get it', 'pomiń, łapię'],
  grid: ['layout grid: 12 col, 80 margin, 24 gutter, 64 row', 'siatka: 12 kolumn, margines 80, odstęp 24, wiersz 64'],
  // work
  layers: ['layers', 'warstwy'],
  work_hint: ['hover a project → it gets its colour back and paints the whole canvas', 'najedź na projekt → odzyskuje kolor i maluje nim całe płótno'],
  work_hint_m: ['scroll → the card in the middle gets its colour back', 'przewijaj → karta na środku odzyskuje kolor'],
  you: ['you (future client?)', 'ty (może następna klientka?)'],
  work_count: ['work | 11 sites', 'projekty | 11 stron'],
  // project
  see_how: ["see how it's made", 'jak to jest zrobione'],
  visit: ['visit ↗', 'zobacz stronę ↗'],
  steal: ['steal the idea', 'ukradnij pomysł'],
  steal_sub: ['the stuff people miss on', 'łatwo je przegapić. smaczki ze strony'],
  try_it: ['try it →', 'sprawdź →'],
  steal_end: ['go on, steal it. or hire us and get the original.', 'śmiało, kradnij. albo weź nas i masz oryginał.'],
  make_mine: ['make it mine →', 'chcę coś takiego →'],
  every_other: ['every other', 'każda inna'],
  canvas_back: ['← canvas', '← wszystkie projekty'],
  crumbs: ['peerscollective / work /', 'peerscollective / projekty /'],
  whole_thing: ['we did the whole thing.\nnot just the website.', 'zrobiłyśmy całość,\nnie tylko stronę.'],
  the_brand: ['the brand', 'marka'],
  in_wild: ['logo in the wild', 'logo w akcji'],
  play: ['play with it', 'pobaw się'],
  play_note: ["scroll it. tap it.\nit's the real site, live in the phone.", 'przewijaj, klikaj.\nto prawdziwa strona, działa w tym telefonie.'],
  open_live: ['open the live site ↗', 'otwórz stronę ↗'],
  loops_note: ['the 3 tricks above loop on their own,\nso people get it without clicking.', '3 triki wyżej odpalają się same,\nwięc łapiesz je bez klikania.'],
  close: ['close', 'zamknij'],
  // about
  hi: ["hi, i'm karina beers.", 'hej, jestem karina beers.'],
  inspect_me: ['inspect me', 'pokaż detale'],
  // footer
  made_remote: ['made remotely. © 2026', 'pracujemy zdalnie. © 2026'],
  top: ['back to top ↑', 'do góry ↑'],
} as const;

export type Key = keyof typeof d;
export const tr = (lang: Lang, k: Key): string => d[k][lang === 'en' ? 0 : 1];
export const L = (lang: Lang, en: string, pl: string) => (lang === 'en' ? en : pl);
export const href = (lang: Lang, path: string) => (lang === 'pl' ? '/pl' + (path === '/' ? '/' : path) : path);
