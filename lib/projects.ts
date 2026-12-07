export type Lang = 'en' | 'pl';
export type T = { en: string; pl: string };
const t = (en: string, pl?: string): T => ({ en, pl: pl ?? en });

export type Trick = { title: T; desc: T; short: T; img: string; frames?: string[]; tags?: T[] };
export type Note = { x: number; y: number; r?: number; text: T; w?: number; to?: [number, number] };
export type Chip = { x: number; y: number; text: T; kind?: 'num' | 'label' };

export type Project = {
  slug: string;
  n: number;
  name: string;
  live: string;
  shot: string;
  phone: string;
  /** optional right-half picture for the vs view, when the real shot's right half hides the point */
  vsShot?: string;
  where: T; // "bakery & coffee, london"
  meta: T; // bar line
  scope: T; // case study second line
  hoverLine: T;
  hoverNote: T;
  vsLabel: T;
  sameLine: T;
  c: {
    bg: string; // bar / page bg
    ink: string; // main accent
    dim: string; // secondary text
    panel: string; // layers panel tint (hover)
    soft: string; // steal loop bg
    window: string; // steal window bg
    body: string; // steal body text
    btnInk: string; // text on accent buttons
    visitBg: string;
    visitInk: string;
    caseBg: string;
    tile: string;
    tileBig: string;
    next: string;
    barText?: string; // text on the steal window title bar
    linkInk?: string; // 'try it' links in the steal window
    ctaInk?: string; // text on the steal window button
  };
  outcome: T; // one sentence: what the site does for the business
  cats: string[];
  short?: string;
  noteBg?: string;
  swatchAt?: [number, number];
  mock?: string;
  tricks: Trick[];
  stealNote: T;
  stealNotePos: { x: number; y: number; r: number; color?: string };
  vsNotes: Note[];
  inspectNotes: Note[];
  inspectChips: Chip[];
  swatches: { name: T; hex: string }[];
  type: { label: T; sample: string; font: string; size: number; img?: string; imgW?: number }[];
  aa: { font: string; img?: string; w?: number };
  section2: T;
  s2: { big: string; small: string[]; bigNote: T; smallNote: T; bigBg: string };
  next: { slug: string; label: T };
};

export const projects: Project[] = [
  {
    slug: 'heavy-cream',
    outcome: t("Pre-order tomorrow's croissants until 9pm, so the bakery bakes what is already sold.", 'Zamawiasz jutrzejsze croissanty do 21:00, więc piekarnia piecze to, co już sprzedane.'),
    cats: ['eat'],
    n: 1,
    name: 'heavy cream',
    live: '/heavy-cream/',
    shot: '/w/heavy-cream-piekarnia-londyn-projekt-strony.webp',
    phone: '/a/heavy-cream-piekarnia-londyn-strona-na-telefon.webp',
    where: t('bakery & coffee, london', 'piekarnia i kawa, londyn'),
    meta: t('bakery & coffee, london, concept | creative direction, design, code', 'piekarnia i kawa, londyn, koncept | creative direction, design, kod'),
    scope: t('bakery & coffee, london\nbrand identity, packaging, merch, website', 'piekarnia i kawa, londyn\nidentyfikacja, opakowania, merch, strona'),
    hoverLine: t('heavy cream | butter. flour. patience.  →  click to open', 'heavy cream | masło. mąka. cierpliwość.  →  kliknij, żeby otworzyć'),
    hoverNote: t('the croissant falls asleep after 6pm', 'croissant zasypia po 18:00'),
    vsLabel: t('vs. a normal bakery', 'vs. zwykła piekarnia'),
    sameLine: t('same croissant. different website.', 'ten sam croissant. inna strona.'),
    c: { bg: '#ffe3ea', ink: '#a30f1a', dim: '#c46a78', panel: '#ffd6e0', soft: '#f3d9de', window: '#fff7ee', body: '#6b4a52', btnInk: '#ffe3ea', visitBg: '#a30f1a', visitInk: '#ffe3ea', caseBg: '#ffe3ea', tile: '#fff7ee', tileBig: '#ffd6e0', next: '#e5321b' },
    tricks: [
      { title: t('the croissant sleeps', 'croissant śpi'), desc: t('after 18:00 the hero croissant dozes off. the bakery is closed and the site knows it.', 'po 18:00 croissant zasypia. piekarnia jest zamknięta i strona o tym wie.'), short: t('after 18:00', 'po 18:00'), img: '/a/croissant.webp' },
      { title: t('write on the cake', 'napisz na torcie'), desc: t('type a message, the piping bag follows your letters across the cake.', 'wpisujesz życzenia, a rękaw cukierniczy pisze je na torcie.'), short: t('the piping bag follows', 'rękaw pisze za ciebie'), img: '/a/box.webp' },
      { title: t('out 4 min ago', 'z pieca 4 min temu'), desc: t('a live "fresh out of the oven" timer. the reason to come in now, not tomorrow.', 'licznik „prosto z pieca” na żywo. powód, żeby przyjść teraz, a nie jutro.'), short: t('the reason to come now', 'powód, żeby przyjść teraz'), img: '/a/cup.webp' },
    ],
    stealNote: t('opens 0.25s after the site,\noverlapping it a bit', 'otwiera się 0,25 s po stronie,\ntrochę na nią nachodząc'),
    stealNotePos: { x: 780, y: 680, r: -3 },
    vsNotes: [
      { x: 1000, y: 620, r: -3, text: t('a croissant you want to bite', 'croissant, którego chce się ugryźć') },
      { x: 1150, y: 520, r: 2, text: t('a reason to come TODAY', 'powód, żeby przyjść DZIŚ') },
    ],
    inspectNotes: [
      { x: 70, y: 410, r: -2, text: t('the croissant is the hero.\nno slider, no stock photo', 'croissant jest bohaterem.\nbez slidera, bez stocka') },
      { x: 960, y: 575, r: -2, text: t('"out 4 min ago" =\nthe reason to come NOW', '„z pieca 4 min temu” =\npowód, żeby przyjść TERAZ') },
      { x: 1120, y: 236, r: 0, text: t('red from the butter wrapper.\nnot a pantone, a wrapper.', 'czerwień z papierka od masła.\nnie pantone, papierek.') },
      { x: 360, y: 650, r: -2, text: t('the nav is a tray,\nlike the counter', 'menu to taca,\njak na ladzie') },
    ],
    inspectChips: [
      { x: 226, y: 210, text: t('48'), kind: 'num' },
      { x: 150, y: 100, text: t('64'), kind: 'num' },
      { x: 546, y: 545, text: t('32'), kind: 'num' },
      { x: 300, y: 236, text: t('display: fraunces black', 'nagłówek: fraunces black') },
      { x: 880, y: 196, text: t('script: yellowtail', 'odręczny: yellowtail') },
      { x: 1240, y: 500, text: t('label: dm mono, caps', 'etykieta: dm mono, wersaliki') },
    ],
    swatches: [
      { name: t('pink', 'róż'), hex: '#FFDCE6' },
      { name: t('cherry', 'wiśnia'), hex: '#A10E1A' },
      { name: t('cream', 'krem'), hex: '#FFF4EA' },
      { name: t('butter', 'masło'), hex: '#F7C873' },
    ],
    type: [
      { label: t('logo: cherry bomb one'), sample: '', font: '', size: 0, img: '/a/hc-type-logo.webp', imgW: 209 },
      { label: t('headlines: fraunces black, soft 100, wonk', 'nagłówki: fraunces black, soft 100, wonk'), sample: '', font: '', size: 0, img: '/a/hc-type-head.webp', imgW: 406 },
      { label: t('script: yellowtail', 'odręczny: yellowtail'), sample: '', font: '', size: 0, img: '/a/hc-type-script2.webp', imgW: 216 },
      { label: t('merch: metal mania'), sample: '', font: '', size: 0, img: '/a/hc-type-merch.webp', imgW: 182 },
      { label: t('body: instrument sans', 'tekst: instrument sans'), sample: '', font: '', size: 0, img: '/a/hc-type-body.webp', imgW: 258 },
      { label: t('labels: dm mono', 'etykiety: dm mono'), sample: '', font: '', size: 0, img: '/a/hc-type-mono.webp', imgW: 235 },
    ],
    mock: '/a/mock-hc-tee.webp',
    aa: { font: '', img: '/a/hc-type-aa.webp' },
    section2: t('packaging & merch', 'opakowania i merch'),
    s2: { big: '/a/box.webp', small: ['/a/tee.webp', '/a/tote.webp', '/a/stickers.webp'], bigNote: t('the box is the billboard.\nevery delivery = an ad', 'pudełko to billboard.\nkażda dostawa = reklama'), smallNote: t('people wear the bakery home', 'ludzie noszą piekarnię na sobie'), bigBg: '#ffd6e0' },
    next: { slug: 'gnam', label: t('next →  gnam, trattoria, kraków', 'dalej →  gnam, trattoria, kraków') },
  },
  {
    slug: 'gnam',
    outcome: t('Menu, booking and the way there fit on order tickets you read in ten seconds.', 'Menu, rezerwacja i dojazd mieszczą się na bloczkach, które czytasz w dziesięć sekund.'),
    cats: ['eat', 'out'],
    n: 2,
    name: 'gnam',
    live: '/gnam/',
    shot: '/w/gnam-trattoria-krakow-projekt-strony.webp',
    phone: '/a/gnam-trattoria-krakow-strona-na-telefon.webp',
    where: t('trattoria, kraków'),
    meta: t('trattoria, kraków, concept | creative direction, design, code', 'trattoria, kraków, koncept | creative direction, design, kod'),
    scope: t('trattoria, kraków\nbrand identity, print, menu, website', 'trattoria, kraków\nidentyfikacja, druk, menu, strona'),
    hoverLine: t('gnam | trattoria, kraków  →  click to open', 'gnam | trattoria, kraków  →  kliknij, żeby otworzyć'),
    hoverNote: t('the nav hangs like order tickets', 'menu wisi jak bloczki w kuchni'),
    vsLabel: t('vs. a normal trattoria', 'vs. zwykła trattoria'),
    sameLine: t('same pasta. different website.', 'ten sam makaron. inna strona.'),
    c: { bg: '#fff3e3', ink: '#e5321b', dim: '#b0805e', panel: '#ffe9d0', soft: '#f6e2c8', window: '#fff3e3', body: '#6b4a3a', btnInk: '#fff3e3', visitBg: '#e5321b', visitInk: '#fff3e3', caseBg: '#fff3e3', tile: '#ffffff', tileBig: '#f6e2c8', next: '#f5b300' },
    tricks: [
      { title: t('the tiramisu builds itself', 'tiramisu układa się samo'), desc: t('scroll and the layers stack: biscuit, mascarpone, cocoa.', 'przewijasz, a warstwy się układają: biszkopt, mascarpone, kakao.'), short: t('scroll, it stacks', 'przewijasz i rośnie'), img: '/a/gn-s3.webp' },
      { title: t('take a number', 'weź numerek'), desc: t('pull a ticket like at the deli counter, then book your table.', 'bierzesz numerek jak w mięsnym i rezerwujesz stolik.'), short: t('like at the deli counter', 'jak w mięsnym'), img: '/a/gn-s1.webp' },
      { title: t('the nav is a ticket rail', 'menu wisi jak bloczki w kuchni'), desc: t('menu, prenota, la storia, dove: hung like comandas in the kitchen.', 'menu, prenota, la storia, dove: wiszą jak bloczki zamówień w kuchni.'), short: t('comandas in the kitchen', 'bloczki w kuchni'), img: '/a/gn-s2.webp' },
    ],
    stealNote: t('the bits people screenshot.\nthen: "make it mine"', 'rzeczy, które ludzie screenują.\npotem: „chcę taki”'),
    stealNotePos: { x: 640, y: 360, r: -3 },
    vsNotes: [
      { x: 770, y: 320, r: -3, text: t('the nav = order tickets\non a rail', 'menu = bloczki zamówień\nna szynie') },
      { x: 760, y: 590, r: 2, text: t('you can almost smell this one', 'tu prawie czuć zapach') },
    ],
    inspectNotes: [
      { x: 60, y: 330, r: -2, text: t('menu, prenota, storia, dove:\nhung like comandas\nin the kitchen', 'menu, prenota, storia, dove:\nwiszą jak bloczki\nw kuchni') },
      { x: 500, y: 380, r: 2, text: t('GNAM, huge.\nreadable from the tram', 'GNAM, ogromne.\nwidać z tramwaju') },
      { x: 820, y: 360, r: -2, text: t("the waiter's pen:\nthe red italic bits", 'długopis kelnera:\nczerwone kursywy') },
      { x: 1185, y: 400, r: 0, text: t("carta + pomodoro.\nthat's it.", 'carta + pomodoro.\ni tyle.') },
    ],
    inspectChips: [
      { x: 130, y: 32, text: t('labels: ibm plex mono', 'etykiety: ibm plex mono') },
      { x: 60, y: 505, text: t('display: inter black', 'nagłówek: inter black') },
      { x: 1010, y: 292, text: t('handwritten: instrument serif italic', 'odręczne: instrument serif italic') },
      { x: 30, y: 662, text: t('40'), kind: 'num' },
      { x: 650, y: 470, text: t('32'), kind: 'num' },
    ],
    swatches: [
      { name: t('carta'), hex: '#FFF3E3' },
      { name: t('pomodoro'), hex: '#E5321B' },
      { name: t('inchiostro'), hex: '#131414' },
      { name: t('tuorlo'), hex: '#FFC629' },
    ],
    type: [
      { label: t('display: inter black', 'nagłówek: inter black'), sample: 'GNAM. pizza, pasta, dolci.', font: "'Inter', sans-serif;900", size: 30 },
      { label: t('serif: instrument serif italic', 'szeryf: instrument serif italic'), sample: 'mangia un pezzo. scusa.', font: "'Instrument Serif', serif;italic", size: 32 },
      { label: t('labels: ibm plex mono', 'etykiety: ibm plex mono'), sample: 'COMANDA Nº 01 · 36 PIATTI', font: "'IBM Plex Mono', monospace;400", size: 16 },
    ],
    aa: { font: "'Inter', sans-serif;900" },
    section2: t('print & the room', 'druk i wnętrze'),
    s2: { big: '/a/gn-big.webp', small: ['/a/gn-s1.webp', '/a/gn-s2.webp', '/a/gn-s3.webp'], bigNote: t('tables get a postcard,\nnot a flyer', 'na stołach pocztówka,\nnie ulotka'), smallNote: t('take a number,\nlike at the deli', 'weź numerek,\njak w mięsnym'), bigBg: '#f6e2c8' },
    next: { slug: 'dakdak', label: t('next →  dakdak, chicken & soju, paris', 'dalej →  dakdak, kurczak i soju, paryż') },
  },
  {
    slug: 'dakdak',
    outcome: t('Order pick-up online and watch your number come up, like at the counter.', 'Zamawiasz na wynos online i widzisz swój numerek, jak przy ladzie.'),
    cats: ['eat', 'out'],
    n: 3,
    name: 'dakdak',
    live: '/dakdak/',
    shot: '/w/dakdak-restauracja-paryz-projekt-strony.webp',
    phone: '/a/dakdak-restauracja-paryz-strona-na-telefon.webp',
    where: t('chicken & soju, paris', 'kurczak i soju, paryż'),
    meta: t('chicken & soju, paris, concept | creative direction, design, code', 'kurczak i soju, paryż, koncept | creative direction, design, kod'),
    scope: t('chicken & soju, paris\nbrand identity, packaging, photo booth, website', 'kurczak i soju, paryż\nidentyfikacja, opakowania, fotobudka, strona'),
    hoverLine: t('dakdak | chicken & soju, paris  →  click to open', 'dakdak | kurczak i soju, paryż  →  kliknij, żeby otworzyć'),
    hoverNote: t('your number, live on the counter screen', 'twój numerek na żywo, jak przy ladzie'),
    vsLabel: t('vs. a normal chicken place', 'vs. zwykła knajpa z kurczakiem'),
    sameLine: t('same chicken. different website.', 'ten sam kurczak. inna strona.'),
    c: { bg: '#0b0a09', ink: '#f5b300', dim: '#8a847b', panel: '#15130f', soft: '#232019', window: '#141210', body: '#cfcbc4', btnInk: '#0b0a09', visitBg: '#f5b300', visitInk: '#0b0a09', caseBg: '#0b0a09', tile: '#15130f', tileBig: '#1e1b16', next: '#ffffff' },
    tricks: [
      { title: t('pick a sauce', 'wybierz sos'), desc: t('soy garlic, yangnyeom, snow cheese: the whole site turns that colour.', 'wybierasz sos (sojowo-czosnkowy, yangnyeom, serowy), a cała strona zmienia kolor.'), short: t('the site turns that colour', 'strona zmienia kolor'), img: '/a/dk-s3.webp' },
      { title: t('live pick-up counter', 'numerek do odbioru na żywo'), desc: t('the order number ticks up like the screen at the counter.', 'numer zamówienia rośnie jak na ekranie przy ladzie.'), short: t('ticks up like at the counter', 'rośnie jak przy ladzie'), img: '/a/dk-s2.webp' },
      { title: t('2am photo booth', 'fotobudka o 2 w nocy'), desc: t('strip photos from the booth, developing as you scroll.', 'paski zdjęć z fotobudki wywołują się, kiedy przewijasz.'), short: t('strips develop as you scroll', 'zdjęcia wywołują się przy przewijaniu'), img: '/a/dk-s1.webp' },
    ],
    stealNote: t('the bits people screenshot.\nthen: "make it mine"', 'rzeczy, które ludzie screenują.\npotem: „chcę taki”'),
    stealNotePos: { x: 720, y: 240, r: -3 },
    vsNotes: [
      { x: 760, y: 120, r: -3, text: t('a live counter.\nfeels open right now', 'licznik na żywo.\nod razu wiesz, że otwarte') },
      { x: 1000, y: 650, r: 2, text: t('the colour IS the sauce', 'kolor TO sos') },
    ],
    inspectNotes: [
      { x: 110, y: 556, r: -2, text: t('dakdak in hangul, set\nlike a neon sign at 2am', 'dakdak po koreańsku,\njak neon o 2 w nocy') },
      { x: 1000, y: 618, r: 0, text: t('the order number ticks up\nlike the screen at the counter', 'numer zamówienia rośnie\njak ekran przy ladzie') },
      { x: 820, y: 690, r: -2, text: t('pick a sauce: the whole\nsite turns that colour', 'wybierz sos: cała\nstrona zmienia kolor') },
    ],
    inspectChips: [
      { x: 112, y: 124, text: t('hangul: black han sans') },
      { x: 1016, y: 152, text: t('counter: doto', 'licznik: doto') },
      { x: 1000, y: 368, text: t('wordmark: krona one', 'logotyp: krona one') },
      { x: 372, y: 656, text: t('labels: antonio', 'etykiety: antonio') },
    ],
    swatches: [
      { name: t('ink', 'czerń'), hex: '#0B0A09' },
      { name: t('sauce yellow', 'żółty sos'), hex: '#F5B300' },
      { name: t('rice', 'ryż'), hex: '#EFE6D6' },
      { name: t('yangnyeom'), hex: '#D7261E' },
    ],
    type: [
      { label: t('hangul: black han sans'), sample: '닭닭 치킨', font: "'Black Han Sans', sans-serif;400", size: 30 },
      { label: t('wordmark: krona one', 'logotyp: krona one'), sample: 'DAKDAK', font: "'Krona One', sans-serif;400", size: 22 },
      { label: t('counter: doto', 'licznik: doto'), sample: '0412', font: "'Doto', monospace;900", size: 26 },
      { label: t('labels: antonio', 'etykiety: antonio'), sample: 'PICK A SAUCE', font: "'Antonio', sans-serif;700", size: 24 },
    ],
    aa: { font: "'Black Han Sans', sans-serif;400" },
    section2: t('the booth & the box', 'fotobudka i pudełko'),
    s2: { big: '/a/dk-big.webp', small: ['/a/dk-s1.webp', '/a/dk-s2.webp', '/a/dk-s3.webp'], bigNote: t('the box glows\nat 2am', 'pudełko świeci\no 2 w nocy'), smallNote: t('strips from the booth,\nnot a gallery page', 'paski z fotobudki,\nnie galeria'), bigBg: '#1e1b16' },
    next: { slug: 'grzywka', label: t('next →  grzywka, hair salon, warszawa', 'dalej →  grzywka, salon fryzjerski, warszawa') },
  },
  {
    slug: 'grzywka',
    outcome: t('The cuts are on the site, so you show the fringe you want instead of describing it.', 'Fryzury są na stronie, więc pokazujesz palcem grzywkę, zamiast ją opisywać.'),
    cats: ['look'],
    n: 4,
    name: 'grzywka',
    live: '/grzywka/',
    shot: '/w/grzywka-salon-fryzjerski-warszawa-projekt-strony.webp',
    phone: '/a/grzywka-salon-fryzjerski-warszawa-strona-na-telefon.webp',
    where: t('hair salon, warszawa', 'salon fryzjerski, warszawa'),
    meta: t('hair salon, warszawa, concept | creative direction, design, code', 'salon fryzjerski, warszawa, koncept | creative direction, design, kod'),
    scope: t('hair salon, warszawa\nbrand identity, the salon, lookbook, website', 'salon fryzjerski, warszawa\nidentyfikacja, salon, lookbook, strona'),
    hoverLine: t('grzywka | the wolf is back  →  click to open', 'grzywka | wolf cut wraca  →  kliknij, żeby otworzyć'),
    hoverNote: t('cut her fringe with the scissors', 'przytnij jej grzywkę nożyczkami'),
    vsLabel: t('vs. a normal salon', 'vs. zwykły salon'),
    sameLine: t('same haircut. different website.', 'ta sama fryzura. inna strona.'),
    c: { bg: '#de2a59', ink: '#ffffff', dim: '#ffc2d2', panel: '#c81f4c', soft: '#f6d3dd', window: '#ffffff', body: '#444444', btnInk: '#ffffff', visitBg: '#a6d8f5', visitInk: '#111111', caseBg: '#ffe6ee', tile: '#ffffff', tileBig: '#ffd0dc', next: '#fff4e2' },
    tricks: [
      { title: t('cut her fringe', 'obetnij jej grzywkę'), desc: t('drag the scissors across her bangs. oh no. then we fix it.', 'przeciągnij nożyczki po grzywce. o nie. potem to naprawiamy.'), short: t('oh no. then we fix it', 'o nie. potem naprawiamy'), img: '/a/gz-s1.webp' },
      { title: t('the lookbook flips', 'lookbook jak gazeta'), desc: t('scroll and the 10 looks turn like magazine pages.', 'przewijasz, a 10 fryzur przewraca się jak strony gazety.'), short: t('10 looks, magazine pages', '10 fryzur, strony gazety'), img: '/a/gz-s2.webp' },
      { title: t('10 new cuts!', '10 nowych fryzur!'), desc: t('a burst sticker, a barcode, a flip phone: the whole y2k teen mag.', 'naklejka „nowość!”, kod kreskowy, telefon z klapką: czyste bravo girl z 2003.'), short: t('burst, barcode, flip phone', 'naklejka, kod kreskowy, klapka'), img: '/a/gz-s3.webp' },
    ],
    stealNote: t('the bits people screenshot.\nthen: "make it mine"', 'rzeczy, które ludzie screenują.\npotem: „chcę taki”'),
    stealNotePos: { x: 340, y: 590, r: -3, color: '#ffffff' },
    vsNotes: [
      { x: 1230, y: 130, r: -3, text: t('cut her fringe.\nreally.', 'obetnij jej grzywkę.\nserio.') },
      { x: 760, y: 690, r: -2, text: t('a magazine cover,\nnot a price list', 'okładka gazety,\nnie cennik') },
    ],
    inspectNotes: [
      { x: 330, y: 172, r: -2, text: t('a magazine cover,\nnot a salon price list', 'okładka gazety,\nnie cennik salonu') },
      { x: 1120, y: 330, r: 2, text: t('cut her fringe.\nit grows back 1 cm a month', 'obetnij jej grzywkę.\nodrasta 1 cm miesięcznie') },
      { x: 560, y: 420, r: -2, text: t('the burst = y2k teen mag', 'ta naklejka = bravo girl 2003') },
      { x: 1180, y: 100, r: 0, text: t('pink + baby blue gel.\nnothing beige.', 'róż + błękitny żel.\nzero beżu.') },
    ],
    inspectChips: [
      { x: 40, y: 162, text: t('masthead: unbounded black', 'winieta: unbounded black') },
      { x: 60, y: 400, text: t('display: bodoni moda italic', 'nagłówek: bodoni moda italic') },
      { x: 60, y: 612, text: t('body: schibsted grotesk', 'tekst: schibsted grotesk') },
      { x: 30, y: 532, text: t('48'), kind: 'num' },
      { x: 500, y: 165, text: t('24'), kind: 'num' },
    ],
    swatches: [
      { name: t('hot pink', 'ostry róż'), hex: '#DE2A59' },
      { name: t('baby blue', 'błękit'), hex: '#A6D8F5' },
      { name: t('ink', 'czerń'), hex: '#111111' },
      { name: t('chrome', 'chrom'), hex: '#D9DDE3' },
    ],
    type: [
      { label: t('masthead: unbounded black', 'winieta: unbounded black'), sample: 'grzywka', font: "'Unbounded', sans-serif;900", size: 34 },
      { label: t('display: bodoni moda italic', 'nagłówek: bodoni moda italic'), sample: 'the wolf is back', font: "'Bodoni Moda', serif;italic", size: 34 },
      { label: t('body: schibsted grotesk', 'tekst: schibsted grotesk'), sample: 'fringe trims are free, forever', font: "'Schibsted Grotesk', sans-serif;400", size: 18 },
    ],
    aa: { font: "'Unbounded', sans-serif;900" },
    section2: t('the salon', 'salon'),
    s2: { big: '/a/gz-big.webp', small: ['/a/gz-s1.webp', '/a/gz-s2.webp', '/a/gz-s3.webp'], bigNote: t('the shopfront looks\nlike the website', 'witryna wygląda\njak strona'), smallNote: t('the booking reminder\nis a flip phone', 'przypomnienie o wizycie\nprzychodzi na klapkę'), bigBg: '#ffd0dc' },
    next: { slug: 'mieta', label: t('next →  mięta, dental clinic, kraków', 'dalej →  mięta, stomatologia, kraków') },
  },
  {
    slug: 'mieta',
    outcome: t('You hear the drill before you come, and you add up the bill before the first visit.', 'Wiertło słyszysz, zanim przyjdziesz, a rachunek liczysz jeszcze przed pierwszą wizytą.'),
    cats: ['look', 'calm'],
    n: 5,
    name: 'mięta',
    short: 'mt',
    live: '/mieta/',
    shot: '/w/mieta-dentysta-krakow-projekt-strony.webp',
    phone: '/a/mieta-dentysta-krakow-strona-na-telefon.webp',
    vsShot: '/a/mieta-dentysta-krakow-vs.webp',
    where: t("dental clinic, kraków", "stomatologia, kraków"),
    meta: t("dental clinic, kraków, concept | creative direction, design, code", "stomatologia, kraków, koncept | creative direction, design, kod"),
    scope: t("dental clinic, kraków podgórze\nbrand identity, photo direction, website, booking", "stomatologia, kraków podgórze\nidentyfikacja, fotografia, strona, rezerwacje"),
    hoverLine: t("mięta | listen to the drill first  →  click to open", "mięta | najpierw posłuchaj wiertła  →  kliknij, żeby otworzyć"),
    hoverNote: t("switch the drill to headphones", "przełącz wiertło na słuchawki"),
    vsLabel: t("vs. a normal dentist", "vs. zwykły dentysta"),
    sameLine: t("same chair. different website.", "ten sam fotel. inna strona."),
    c: { bg: '#eef4ef', ink: '#1f5c42', dim: '#7d9a8a', panel: '#e2ece5', soft: '#e2ece5', window: '#fbfaf6', body: '#4f6b60', btnInk: '#eef4ef', visitBg: '#1f5c42', visitInk: '#eef4ef', caseBg: '#eef4ef', tile: '#fbfaf6', tileBig: '#d7ecdf', next: '#1f5c42' },
    noteBg: 'rgba(238,244,239,.86)',
    swatchAt: [800, 124],
    tricks: [
      { title: t("the drill goes quiet", "wiertło cichnie"), desc: t("press play, then switch to our headphones: 78 dB drops to 56.", "włączasz wiertło i przełączasz na nasze słuchawki: z 78 dB robi się 56."), short: t("hear it before you come", "posłuchaj, zanim przyjdziesz"), img: '/a/l/mt-t0-0.webp', frames: ["/a/l/mt-t0-0.webp", "/a/l/mt-t0-1.webp"], tags: [t("no headphones", "bez słuchawek"), t("with headphones", "w słuchawkach")] },
      { title: t("a price card you fill in", "kartka z ceną"), desc: t("tick treatments in the price list, they land on a handwritten plan with the total. save it as a pdf.", "zaznaczasz zabiegi w cenniku, a lądują na odręcznym planie z sumą. zapisujesz go jako pdf."), short: t("the bill before the chair", "rachunek przed fotelem"), img: '/a/l/mt-t1-0.webp', frames: ["/a/l/mt-t1-0.webp", "/a/l/mt-t1-1.webp"], tags: [t("empty card", "pusta kartka"), t("2 030–2 830 zł", "2 030–2 830 zł")] },
      { title: t("a waiting room you can click", "poczekalnia do klikania"), desc: t("the sofa leads to the first visit, the dental chair to booking, the books on the table to prices.", "kanapa prowadzi do pierwszej wizyty, fotel w gabinecie do rezerwacji, książki na stoliku do cennika."), short: t("look around first", "najpierw się rozejrzyj"), img: '/a/l/mt-t2-0.webp', frames: ["/a/l/mt-t2-0.webp", "/a/l/mt-t2-1.webp"], tags: [t("the room", "poczekalnia"), t("books on the table", "książki na stoliku")] },
    ],
    stealNote: t('the bits people screenshot.\nthen: "make it mine"', 'rzeczy, które ludzie screenują.\npotem: „chcę taki”'),
    stealNotePos: { x: 640, y: 360, r: -3 },
    vsNotes: [
      { x: 1090, y: 160, r: 2, text: t("the first screen is a player,\nnot a promise", "pierwszy ekran to odtwarzacz,\nnie obietnica"), to: [1100, 324] },
      { x: 1120, y: 612, r: -2, text: t("a headphone switch instead of\n\"a friendly atmosphere\"", "przełącznik słuchawek\nzamiast „miłej atmosfery”"), to: [1250, 528] },
    ],
    inspectNotes: [
      { x: 590, y: 262, r: -2, text: t("a plain grotesk, set tight.\nno clipart teeth", "prosty grotesk, ciasno złożony.\nzero ząbków z clipartu"), to: [445, 285] },
      { x: 700, y: 404, r: 2, text: t("78 dB is the real drill.\nin the headphones it's 56", "78 dB to prawdziwe wiertło.\nw słuchawkach robi się 56"), to: [612, 478] },
      { x: 800, y: 560, r: -1, text: t("handwriting only where\na person would write", "pismo odręczne tylko tam,\ngdzie pisałby człowiek"), to: [290, 528] },
      { x: 1100, y: 120, r: 0, text: t("paper and bottle green.\nmint only on what plays", "papier i butelkowa zieleń.\nmięta tylko na tym, co gra") },
    ],
    inspectChips: [
      { x: 330, y: 330, text: t("display: schibsted grotesk", "nagłówek: schibsted grotesk") },
      { x: 340, y: 503, text: t("hand: caveat", "odręczne: caveat") },
      { x: 794, y: 700, text: t("labels: jetbrains mono", "etykiety: jetbrains mono") },
      { x: 572, y: 196, text: t('57'), kind: 'num' },
    ],
    swatches: [
      { name: t("paper", "papier"), hex: '#F5F3EE' },
      { name: t("bottle green", "butelka"), hex: '#173A30' },
      { name: t("leaf", "liść"), hex: '#2E7A5C' },
      { name: t("mint", "mięta"), hex: '#A8E8C8' },
    ],
    type: [
      { label: t('logo'), sample: '', font: '', size: 0, img: '/a/mt-type-logo.webp', imgW: 100 },
      { label: t("display: schibsted grotesk", "nagłówek: schibsted grotesk"), sample: '', font: '', size: 0, img: '/a/mt-type-display.webp', imgW: 312 },
      { label: t("hand: caveat", "odręczne: caveat"), sample: '', font: '', size: 0, img: '/a/mt-type-italic.webp', imgW: 200 },
      { label: t("body: schibsted grotesk", "tekst: schibsted grotesk"), sample: '', font: '', size: 0, img: '/a/mt-type-body.webp', imgW: 320 },
      { label: t("labels: jetbrains mono", "etykiety: jetbrains mono"), sample: '', font: '', size: 0, img: '/a/mt-type-mono.webp', imgW: 242 },
    ],
    aa: { font: '', img: '/a/mt-type-aa.webp', w: 119 },
    section2: t("the room", "gabinet"),
    s2: { big: '/a/mt-big.webp', small: ['/a/mt-s1.webp', '/a/mt-s2.webp', '/a/mt-s3.webp'], bigNote: t("a waiting room like a living room,\nnot a corridor", "poczekalnia jak salon,\nnie korytarz"), smallNote: t("headphones and a series\ninstead of the ceiling", "słuchawki i serial\nzamiast sufitu"), bigBg: '#d7ecdf' },
    mock: '/a/mock-mt.webp',
    next: { slug: 'karta', label: t("next →  karta, vet clinic, kraków", "dalej →  karta, weterynarz, kraków") },
  },
  {
    slug: 'karta',
    outcome: t('Owners book online and tell the vet what their pet is scared of before the visit.', 'Opiekun umawia się online i mówi lekarzowi, czego boi się zwierzak, jeszcze przed wizytą.'),
    cats: ['calm'],
    n: 6,
    name: 'karta',
    short: 'kt',
    live: '/karta/',
    shot: '/w/karta-weterynarz-krakow-projekt-strony.webp',
    phone: '/a/karta-weterynarz-krakow-strona-na-telefon.webp',
    where: t("vet clinic, kraków", "weterynarz, kraków"),
    meta: t("vet clinic, kraków, concept | creative direction, design, code", "weterynarz, kraków, koncept | creative direction, design, kod"),
    scope: t("vet clinic, kraków podgórze\nbrand identity, print, website, 24/7 line", "klinika weterynaryjna, kraków podgórze\nidentyfikacja, druk, strona, dyżur 24/7"),
    hoverLine: t("karta | every patient gets a card  →  click to open", "karta | każdy pacjent ma kartę  →  kliknij, żeby otworzyć"),
    hoverNote: t("the pet's file card fills in as you type", "karta pacjenta wypełnia się, gdy piszesz"),
    vsLabel: t("vs. a normal vet", "vs. zwykły weterynarz"),
    sameLine: t("same dog. different website.", "ten sam pies. inna strona."),
    c: { bg: '#f1eadb', ink: '#1f2a44', dim: '#8c836f', panel: '#e7dec9', soft: '#e7dec9', window: '#fbf8f1', body: '#4a4a52', btnInk: '#f1eadb', visitBg: '#1f2a44', visitInk: '#f1eadb', caseBg: '#f4efe6', tile: '#fbf8f1', tileBig: '#e7dec9', next: '#1f2a44' },
    noteBg: 'rgba(241,234,219,.88)',
    swatchAt: [79, 150],
    tricks: [
      { title: t("the discharge board", "tablica wypisów"), desc: t("who went home today: a card with a stamp and one line from the owner.", "kto dziś wrócił do domu: karta z pieczątką i jednym zdaniem od opiekuna."), short: t("home today: 7", "dziś do domu: 7"), img: '/a/l/kt-t0-0.webp', frames: ["/a/l/kt-t0-0.webp", "/a/l/kt-t0-1.webp"], tags: [t("home today: 7", "dziś do domu: 7"), t("cards 5–8", "karty 5–8")] },
      { title: t("a card that fills itself", "karta, która wypełnia się sama"), desc: t("tick what your cat is scared of. the vet reads it before the visit.", "zaznaczasz, czego boi się kot. lekarz czyta to przed wizytą."), short: t("a character, not a number", "charakter, nie numer"), img: '/a/l/kt-t1-0.webp', frames: ["/a/l/kt-t1-0.webp", "/a/l/kt-t1-1.webp"], tags: [t("an empty card", "pusta karta"), t("Fasola, a dog", "Fasola, pies")] },
      { title: t("should we drive now?", "jechać od razu?"), desc: t("pick what you see. the site says: now, today or just watch.", "wybierasz, co widzisz. strona mówi: teraz, dziś albo obserwuj."), short: t("triage in 3 seconds", "triaż w 3 sekundy"), img: '/a/l/kt-t2-0.webp', frames: ["/a/l/kt-t2-0.webp", "/a/l/kt-t2-1.webp"], tags: [t("what do you see?", "co widzisz?"), t("drive now", "jedź od razu")] },
    ],
    stealNote: t('the bits people screenshot.\nthen: "make it mine"', 'rzeczy, które ludzie screenują.\npotem: „chcę taki”'),
    stealNotePos: { x: 640, y: 360, r: -3 },
    vsNotes: [
      { x: 790, y: 140, r: -3, text: t("every patient\ngets a card", "każdy pacjent\ndostaje kartę"), to: [900, 262] },
      { x: 990, y: 600, r: -2, text: t("you can almost feel the paper", "tu prawie czuć papier"), to: [1258, 640] },
    ],
    inspectNotes: [
      { x: 420, y: 200, r: -2, text: t("serif headlines.\nreads like a letter, not an ad", "szeryfowe nagłówki.\nczyta się jak list, nie reklamę"), to: [330, 270] },
      { x: 880, y: 128, r: 2, text: t("tabs in mono,\nlike a real patient file", "zakładki w mono,\njak w prawdziwej kartotece"), to: [860, 268] },
      { x: 990, y: 600, r: -2, text: t("the red = a stamp.\nonly when it matters", "czerwony = pieczątka.\ntylko kiedy to ważne"), to: [1258, 640] },
      { x: 1170, y: 118, r: 0, text: t("paper + ink.\nthat's it.", "papier + atrament.\ni tyle.") },
    ],
    inspectChips: [
      { x: 79, y: 245, text: t("display: newsreader light", "nagłówek: newsreader light") },
      { x: 560, y: 520, text: t("body: instrument sans", "tekst: instrument sans") },
      { x: 250, y: 604, text: t("labels: ibm plex mono", "etykiety: ibm plex mono") },
      { x: 700, y: 270, text: t('78'), kind: 'num' },
      { x: 645, y: 452, text: t('16'), kind: 'num' },
    ],
    swatches: [
      { name: t("paper", "papier"), hex: '#F4EFE6' },
      { name: t("ink", "atrament"), hex: '#1E2A3A' },
      { name: t("stamp", "pieczątka"), hex: '#C8452E' },
      { name: t("ochre", "ochra"), hex: '#D9A441' },
    ],
    type: [
      { label: t('logo'), sample: '', font: '', size: 0, img: '/a/kt-type-logo.webp', imgW: 106 },
      { label: t("display: newsreader light", "nagłówek: newsreader light"), sample: '', font: '', size: 0, img: '/a/kt-type-display.webp', imgW: 390 },
      { label: t("italic: newsreader italic", "kursywa: newsreader italic"), sample: '', font: '', size: 0, img: '/a/kt-type-italic.webp', imgW: 250 },
      { label: t("body: instrument sans", "tekst: instrument sans"), sample: '', font: '', size: 0, img: '/a/kt-type-body.webp', imgW: 293 },
      { label: t("labels: ibm plex mono", "etykiety: ibm plex mono"), sample: '', font: '', size: 0, img: '/a/kt-type-mono.webp', imgW: 211 },
    ],
    aa: { font: '', img: '/a/kt-type-aa.webp', w: 161 },
    section2: t("cards & stamps", "karty i pieczątki"),
    s2: { big: '/a/kt-big.webp', small: ['/a/kt-s1.webp', '/a/kt-s2.webp', '/a/kt-s3.webp'], bigNote: t("the whole team\non one card", "cały zespół\nna jednej karcie"), smallNote: t("a paw print in clay,\nto take home", "odcisk łapy w glinie\nna pamiątkę"), bigBg: '#e7dec9' },
    mock: '/a/mock-kt.webp',
    next: { slug: 'lipinska-kruk', label: t("next →  lipińska kruk, law firm, kraków", "dalej →  lipińska kruk, kancelaria, kraków") },
  },
  {
    slug: 'lipinska-kruk',
    outcome: t('Every clause has a plain-language version, so clients know what they sign.', 'Każdy zapis ma wersję po ludzku, więc klient wie, co podpisuje.'),
    cats: ['calm'],
    n: 7,
    name: 'lipińska kruk',
    short: 'lk',
    live: '/lipinska-kruk/',
    shot: '/w/lipinska-kruk-kancelaria-krakow-projekt-strony.webp',
    phone: '/a/lipinska-kruk-kancelaria-krakow-strona-na-telefon.webp',
    where: t("law firm, kraków", "kancelaria, kraków"),
    meta: t("law firm, kraków, concept | creative direction, design, code", "kancelaria, kraków, koncept | creative direction, design, kod"),
    scope: t("law firm, kraków, wielopole\nbrand identity, photo direction, website, tools", "kancelaria, kraków, wielopole\nidentyfikacja, fotografia, strona, narzędzia"),
    hoverLine: t("lipińska kruk | law you can read  →  click to open", "lipińska kruk | prawo, które da się przeczytać  →  kliknij, żeby otworzyć"),
    hoverNote: t("legalese to plain words, one click", "z prawniczego na ludzki, jednym kliknięciem"),
    vsLabel: t("vs. a normal law firm", "vs. zwykła kancelaria"),
    sameLine: t("same law. different website.", "to samo prawo. inna strona."),
    c: { bg: '#f3eee3', ink: '#1c3b2e', dim: '#8a8676', panel: '#e8e2d3', soft: '#e8e2d3', window: '#fbf8f1', body: '#4a4a42', btnInk: '#f3eee3', visitBg: '#1c3b2e', visitInk: '#f3eee3', caseBg: '#f3eee3', tile: '#fbf8f1', tileBig: '#dde5da', next: '#1c3b2e' },
    noteBg: 'rgba(243,238,227,.9)',
    swatchAt: [75, 118],
    tricks: [
      { title: t("legalese, translated", "z prawniczego na ludzki"), desc: t("flip the switch: the clause in the court's words, then in yours.", "przełączasz: zdanie z pisma, potem to samo po ludzku."), short: t("every clause, twice", "każde zdanie dwa razy"), img: '/a/l/lk-t0-0.webp', frames: ["/a/l/lk-t0-0.webp", "/a/l/lk-t0-1.webp"], tags: [t("as written", "jak w piśmie"), t("in plain words", "po ludzku")] },
      { title: t("how long have I got?", "ile mam czasu?"), desc: t("pick the letter and the day it came. it counts the deadline like a court.", "wybierasz pismo i datę odbioru. termin liczy się jak w sądzie."), short: t("weekends included", "z weekendami"), img: '/a/l/lk-t1-0.webp', frames: ["/a/l/lk-t1-0.webp", "/a/l/lk-t1-1.webp"], tags: [t("what did you get?", "co dostałeś?"), t("deadline counted", "termin liczony")] },
      { title: t("a price before you ask", "cena, zanim zapytasz"), desc: t("two questions, one honest range: fee, court fee, time.", "dwa pytania, uczciwe widełki: honorarium, opłata, czas."), short: t("two taps, one range", "dwa kliknięcia, widełki"), img: '/a/l/lk-t2-0.webp', frames: ["/a/l/lk-t2-0.webp", "/a/l/lk-t2-1.webp"], tags: [t("what will it cost?", "ile to kosztuje?"), t("a range", "widełki")] },
    ],
    stealNote: t('the bits people screenshot.\nthen: "make it mine"', 'rzeczy, które ludzie screenują.\npotem: „chcę taki”'),
    stealNotePos: { x: 640, y: 360, r: -3 },
    vsNotes: [
      { x: 800, y: 664, r: -2, text: t("the clause flips\ninto plain words", "zdanie z pisma\nzmienia się w ludzkie"), to: [790, 588] },
      { x: 1040, y: 300, r: 2, text: t("it reads like a letter, not a code", "czyta się jak list, nie kodeks") },
    ],
    inspectNotes: [
      { x: 330, y: 200, r: -2, text: t("a book serif.\nno gavels, no scales", "książkowy szeryf.\nzero młotków i wag"), to: [300, 270] },
      { x: 420, y: 520, r: 2, text: t("the italic is\nthe plain-words voice", "kursywa to\ngłos „po ludzku”"), to: [380, 520] },
      { x: 690, y: 190, r: -2, text: t("labels in mono,\nlike a case number", "etykiety w mono,\njak sygnatura akt"), to: [640, 300] },
      { x: 1060, y: 150, r: 0, text: t("paper + court green.\nbrass only for § marks.", "papier + sądowa zieleń.\nmosiądz tylko do paragrafów.") },
    ],
    inspectChips: [
      { x: 75, y: 240, text: t("display: libre caslon", "nagłówek: libre caslon") },
      { x: 420, y: 600, text: t("body: instrument sans", "tekst: instrument sans") },
      { x: 600, y: 255, text: t("labels: ibm plex mono", "etykiety: ibm plex mono") },
      { x: 555, y: 265, text: t('65'), kind: 'num' },
      { x: 1030, y: 590, text: t('17'), kind: 'num' },
    ],
    swatches: [
      { name: t("paper", "papier"), hex: '#F3EEE3' },
      { name: t("court green", "sądowa zieleń"), hex: '#1F3D2E' },
      { name: t("brass", "mosiądz"), hex: '#B08A4A' },
      { name: t("margin note", "notka"), hex: '#DDE5DA' },
    ],
    type: [
      { label: t('logo'), sample: '', font: '', size: 0, img: '/a/lk-type-logo.webp', imgW: 206 },
      { label: t("display: libre caslon", "nagłówek: libre caslon"), sample: '', font: '', size: 0, img: '/a/lk-type-display.webp', imgW: 381 },
      { label: t("italic: caslon text italic", "kursywa: caslon text italic"), sample: '', font: '', size: 0, img: '/a/lk-type-italic.webp', imgW: 289 },
      { label: t("body: instrument sans", "tekst: instrument sans"), sample: '', font: '', size: 0, img: '/a/lk-type-body.webp', imgW: 336 },
      { label: t("labels: ibm plex mono", "etykiety: ibm plex mono"), sample: '', font: '', size: 0, img: '/a/lk-type-mono.webp', imgW: 331 },
    ],
    aa: { font: '', img: '/a/lk-type-aa.webp', w: 142 },
    section2: t("the office", "kancelaria"),
    s2: { big: '/a/lk-big.webp', small: ['/a/lk-s1.webp', '/a/lk-s2.webp', '/a/lk-s3.webp'], bigNote: t("a desk by the window,\nnot a reception counter", "biurko przy oknie,\nnie okienko"), smallNote: t("coffee first,\ndocuments second", "najpierw kawa,\npotem dokumenty"), bigBg: '#dde5da' },
    mock: '/a/mock-lk.webp',
    next: { slug: 'zaklad58', label: t("next →  zakład 58, boutique lofts, kraków", "dalej →  zakład 58, lofty, kraków") },
  },
  {
    slug: 'zaklad58',
    outcome: t('Guests pick a loft by its floor plan and its record player, not by a grey photo.', 'Gość wybiera loft po rzucie i gramofonie, a nie po szarym zdjęciu.'),
    cats: ['home'],
    n: 8,
    name: 'zakład 58',
    short: 'zk',
    live: '/zaklad58/',
    shot: '/w/zaklad58-lofty-krakow-projekt-strony.webp',
    phone: '/a/zaklad58-lofty-krakow-strona-na-telefon.webp',
    where: t("boutique lofts, kraków", "lofty, kraków"),
    meta: t("boutique lofts, kraków, concept | creative direction, design, code", "lofty, kraków, koncept | creative direction, design, kod"),
    scope: t("boutique lofts, kraków grzegórzki\nbrand identity, photo direction, website, booking", "lofty, kraków grzegórzki\nidentyfikacja, fotografia, strona, rezerwacje"),
    hoverLine: t("zakład 58 | six lofts, six drawers  →  click to open", "zakład 58 | sześć loftów, sześć szuflad  →  kliknij, żeby otworzyć"),
    hoverNote: t("six drawers, six lofts, one working radio", "sześć szuflad, sześć loftów, jedno radio"),
    vsLabel: t("vs. a normal rental", "vs. zwykły apartament"),
    sameLine: t("same bed. different website.", "to samo łóżko. inna strona."),
    c: { bg: '#efe6d2', ink: '#c4501f', dim: '#a08a6e', panel: '#e4d8bc', soft: '#e4d8bc', window: '#f7f1e3', body: '#5a4636', btnInk: '#fff7ea', visitBg: '#c4501f', visitInk: '#fff7ea', caseBg: '#efe6d2', tile: '#f7f1e3', tileBig: '#e3d3af', next: '#3b2414' },
    noteBg: 'rgba(239,230,210,.9)',
    swatchAt: [108, 130],
    tricks: [
      { title: t("tune the radio", "nastrój radio"), desc: t("turn the dial: every station is a loft, with the record on its turntable.", "kręcisz gałką: każda stacja to loft i płyta z jego gramofonu."), short: t("a loft on every station", "loft na każdej stacji"), img: '/a/l/zk-t0-0.webp', frames: ["/a/l/zk-t0-0.webp", "/a/l/zk-t0-1.webp", "/a/l/zk-t0-2.webp"], tags: [t("93.3 · static", "93,3 · szum"), t("loft 04"), t("loft 05")] },
      { title: t("open a drawer", "otwórz szufladę"), desc: t("the hero is a cabinet. six drawers, six lofts. hover and the front slides to the photo.", "pierwszy ekran to regał. sześć szuflad, sześć loftów. najedź, a front zjedzie i pokaże zdjęcie."), short: t("the cabinet is the building", "regał to budynek"), img: '/a/l/zk-t1-0.webp', frames: ["/a/l/zk-t1-0.webp", "/a/l/zk-t1-1.webp", "/a/l/zk-t1-2.webp"], tags: [t("the cabinet", "szafka"), t("02 · the tub", "02 · wanna"), t("04 · the terrace", "04 · taras")] },
      { title: t("the real floor plan", "prawdziwy rzut"), desc: t("walls, doors, the tub by the window. you know the room before you book.", "ściany, drzwi, wanna przy oknie. znasz pokój, zanim zarezerwujesz."), short: t("scale 1:100", "skala 1:100"), img: '/a/l/zk-t2-0.webp', frames: ["/a/l/zk-t2-0.webp"], tags: [t("loft 01 · 1:100")] },
    ],
    stealNote: t('the bits people screenshot.\nthen: "make it mine"', 'rzeczy, które ludzie screenują.\npotem: „chcę taki”'),
    stealNotePos: { x: 640, y: 360, r: -3 },
    vsNotes: [
      { x: 830, y: 404, r: -2, text: t("the radio picks\nthe loft for you", "radio wybiera\nloft za ciebie"), to: [980, 300] },
      { x: 1110, y: 712, r: -2, text: t("you can almost hear the record", "tu prawie słychać płytę") },
    ],
    inspectNotes: [
      { x: 330, y: 214, r: -2, text: t("a fat, warm serif.\nno stock hotel beds", "tłusty, ciepły szeryf.\nzero łóżek ze stocka"), to: [250, 292] },
      { x: 360, y: 486, r: 2, text: t("the italic is\nthe guest book", "kursywa to\nksięga gości"), to: [330, 445] },
      { x: 600, y: 416, r: -2, text: t("labels in caps,\nlike a key tag", "etykiety wersalikami,\njak brelok"), to: [620, 368] },
      { x: 1100, y: 420, r: 0, text: t("cream + walnut.\none colour per loft.", "krem + orzech.\njeden kolor na loft.") },
    ],
    inspectChips: [
      { x: 108, y: 266, text: t("display: dm serif display", "nagłówek: dm serif display") },
      { x: 108, y: 540, text: t("body: outfit", "tekst: outfit") },
      { x: 108, y: 690, text: t("labels: league spartan", "etykiety: league spartan") },
      { x: 520, y: 300, text: t('62'), kind: 'num' },
    ],
    swatches: [
      { name: t("cream", "krem"), hex: '#EFE6D2' },
      { name: t("black", "czerń"), hex: '#151311' },
      { name: t("brick", "cegła"), hex: '#C4572B' },
      { name: t("mustard", "musztarda"), hex: '#D9A23A' },
    ],
    type: [
      { label: t('logo'), sample: '', font: '', size: 0, img: '/a/zk-type-logo.webp', imgW: 201 },
      { label: t("display: dm serif display", "nagłówek: dm serif display"), sample: '', font: '', size: 0, img: '/a/zk-type-display.webp', imgW: 287 },
      { label: t("italic: dm serif italic", "kursywa: dm serif italic"), sample: '', font: '', size: 0, img: '/a/zk-type-italic.webp', imgW: 236 },
      { label: t("body: outfit", "tekst: outfit"), sample: '', font: '', size: 0, img: '/a/zk-type-body.webp', imgW: 324 },
      { label: t("labels: league spartan", "etykiety: league spartan"), sample: '', font: '', size: 0, img: '/a/zk-type-mono.webp', imgW: 224 },
    ],
    aa: { font: '', img: '/a/zk-type-aa.webp', w: 155 },
    section2: t("the lofts", "lofty"),
    s2: { big: '/a/zk-big.webp', small: ['/a/zk-s1.webp', '/a/zk-s2.webp', '/a/zk-s3.webp'], bigNote: t("a turntable and 200 records,\nnot a tv", "gramofon i 200 płyt,\nzamiast telewizora"), smallNote: t("a cast-iron tub\nby the window", "żeliwna wanna\nprzy oknie"), bigBg: '#e3d3af' },
    mock: '/a/mock-zk.webp',
    next: { slug: 'modul', label: t("next →  moduł, interior studio, kraków", "dalej →  moduł, pracownia wnętrz, kraków") },
  },
  {
    slug: 'modul',
    outcome: t('Clients build a room from the catalogue and see the price before the first meeting.', 'Klient składa pokój z katalogu i widzi cenę przed pierwszym spotkaniem.'),
    cats: ['home'],
    n: 9,
    name: 'moduł',
    short: 'md',
    live: '/modul/',
    shot: '/w/modul-pracownia-wnetrz-krakow-projekt-strony.webp',
    phone: '/a/modul-pracownia-wnetrz-krakow-strona-na-telefon.webp',
    where: t("interior studio, kraków", "pracownia wnętrz, kraków"),
    meta: t("interior studio, kraków, concept | creative direction, design, code", "pracownia wnętrz, kraków, koncept | creative direction, design, kod"),
    scope: t("interior studio, kraków podgórze\nbrand identity, drawings, website, configurator", "pracownia wnętrz, kraków podgórze\nidentyfikacja, rysunki, strona, konfigurator"),
    hoverLine: t("moduł | interiors from a catalogue  →  click to open", "moduł | wnętrza z katalogu  →  kliknij, żeby otworzyć"),
    hoverNote: t("build the sofa, watch the price", "złóż sofę, patrz na cenę"),
    vsLabel: t("vs. a normal studio", "vs. zwykła pracownia"),
    sameLine: t("same sofa. different website.", "ta sama kanapa. inna strona."),
    c: { bg: '#efece4', ink: '#141414', dim: '#8a857a', panel: '#e4e0d4', soft: '#e4e0d4', window: '#f8f6f1', body: '#555555', btnInk: '#efece4', visitBg: '#e2541f', visitInk: '#ffffff', caseBg: '#efece4', tile: '#f8f6f1', tileBig: '#e4e0d5', next: '#141414' },
    noteBg: 'rgba(239,236,228,.9)',
    swatchAt: [1080, 650],
    tricks: [
      { title: t("build the room", "złóż pokój"), desc: t("tick items from the catalogue: the drawing builds, the price adds up.", "zaznaczasz meble z katalogu: rysunek się buduje, cena się sumuje."), short: t("tick, draw, total", "zaznacz, rysuj, suma"), img: '/a/l/md-t0-0.webp', frames: ["/a/l/md-t0-0.webp", "/a/l/md-t0-1.webp", "/a/l/md-t0-2.webp"], tags: [t("an empty room", "pusty pokój"), t("the shelf", "regał"), t("15 500 zł")] },
      { title: t("print the cut-out", "wydrukuj wycinankę"), desc: t("a 1:50 paper model of your room. scissors, glue, kitchen table.", "papierowy model pokoju w skali 1:50. nożyczki, klej, stół w kuchni."), short: t("scale 1:50 on A4", "skala 1:50 na A4"), img: '/a/l/md-t1-0.webp', frames: ["/a/l/md-t1-0.webp"], tags: [t("A4 cut-out", "wycinanka A4")] },
      { title: t("click the furniture", "kliknij mebel"), desc: t("every piece in a drawing opens its catalogue card: size, price, source.", "każdy mebel na rysunku otwiera kartę katalogową: wymiar, cena, źródło."), short: t("card no. K-366", "karta nr K-366"), img: '/a/l/md-t2-0.webp', frames: ["/a/l/md-t2-0.webp"], tags: [t("fig. 1 · living room", "rys. 1 · salon")] },
    ],
    stealNote: t('the bits people screenshot.\nthen: "make it mine"', 'rzeczy, które ludzie screenują.\npotem: „chcę taki”'),
    stealNotePos: { x: 640, y: 360, r: -3 },
    vsNotes: [
      { x: 1150, y: 560, r: 2, text: t("the drawing builds\nas you tick", "rysunek rośnie\nz każdym kliknięciem"), to: [1080, 480] },
      { x: 860, y: 140, r: -2, text: t("it reads like a 1962 catalogue", "czyta się jak katalog z 1962") },
    ],
    inspectNotes: [
      { x: 430, y: 380, r: -2, text: t("a heavy grotesk.\nno glossy renders", "ciężki grotesk.\nzero błyszczących renderów"), to: [520, 330] },
      { x: 520, y: 640, r: 2, text: t("orange is\nthe thing you buy", "oranż to\nrzecz, którą kupujesz"), to: [690, 730] },
      { x: 300, y: 130, r: -2, text: t("labels in mono,\nlike a catalogue number", "etykiety w mono,\njak numer katalogowy"), to: [200, 106] },
      { x: 1100, y: 566, r: 0, text: t("paper + ink.\norange only for prices.", "papier + tusz.\noranż tylko do cen.") },
    ],
    inspectChips: [
      { x: 69, y: 160, text: t("display: instrument sans bold", "nagłówek: instrument sans bold") },
      { x: 69, y: 500, text: t("body: instrument sans", "tekst: instrument sans") },
      { x: 340, y: 128, text: t("labels: ibm plex mono", "etykiety: ibm plex mono") },
      { x: 680, y: 190, text: t('210'), kind: 'num' },
      { x: 330, y: 525, text: t('17'), kind: 'num' },
    ],
    swatches: [
      { name: t("paper", "papier"), hex: '#EFECE4' },
      { name: t("ink", "tusz"), hex: '#111111' },
      { name: t("orange", "oranż"), hex: '#E2541F' },
      { name: t("white", "biel"), hex: '#F8F6F1' },
    ],
    type: [
      { label: t('logo'), sample: '', font: '', size: 0, img: '/a/md-type-logo.webp', imgW: 94 },
      { label: t("display: instrument sans bold", "nagłówek: instrument sans bold"), sample: '', font: '', size: 0, img: '/a/md-type-display.webp', imgW: 331 },
      { label: t("body: instrument sans", "tekst: instrument sans"), sample: '', font: '', size: 0, img: '/a/md-type-body.webp', imgW: 333 },
      { label: t("labels: ibm plex mono", "etykiety: ibm plex mono"), sample: '', font: '', size: 0, img: '/a/md-type-mono.webp', imgW: 239 },
      { label: t("accent: orange, never italic", "akcent: oranż, nigdy kursywa"), sample: '', font: '', size: 0, img: '/a/md-type-price.webp', imgW: 148 },
    ],
    aa: { font: '', img: '/a/md-type-aa.webp', w: 170 },
    section2: t("the projects", "realizacje"),
    s2: { big: '/a/md-big.webp', small: ['/a/md-s1.webp', '/a/md-s2.webp', '/a/md-s3.webp'], bigNote: t("every flat has\na catalogue number", "każde mieszkanie ma\nnumer katalogowy"), smallNote: t("drawn by hand,\nsold by the metre", "rysowane ręcznie,\nliczone za metr"), bigBg: '#e4e0d5' },
    mock: '/a/mock-md.webp',
    next: { slug: 'radiowa58', label: t("next →  radiowa 58, listening bar, kraków", "dalej →  radiowa 58, listening bar, kraków") },
  },
  {
    slug: 'radiowa58',
    outcome: t("The week's music is on the home page and a table is booked without a phone call.", 'Na stronie głównej widać, co gra przez cały tydzień, a stolik rezerwujesz bez dzwonienia.'),
    cats: ['out'],
    n: 10,
    name: 'radiowa 58',
    short: 'br',
    live: '/radiowa58/',
    shot: '/w/radiowa58-bar-krakow-projekt-strony.webp',
    phone: '/a/radiowa58-bar-krakow-strona-na-telefon.webp',
    where: t("listening bar, kraków"),
    meta: t("listening bar, kraków, concept | creative direction, design, code", "listening bar, kraków, koncept | creative direction, design, kod"),
    scope: t("listening bar, kraków grzegórzki\nbrand identity, menu, website, bookings", "listening bar, kraków grzegórzki\nidentyfikacja, karta, strona, rezerwacje"),
    hoverLine: t("radiowa 58 | quiet by the music  →  click to open", "radiowa 58 | ciszej przy muzyce  →  kliknij, żeby otworzyć"),
    hoverNote: t("pull a record from the crate", "wyciągnij płytę ze skrzynki"),
    vsLabel: t("vs. a normal bar", "vs. zwykły bar"),
    sameLine: t("same martini. different website.", "to samo martini. inna strona."),
    c: { bg: '#17110c', ink: '#e3a24a', dim: '#8a7a62', panel: '#211812', soft: '#2a1f17', window: '#211812', body: '#d9ccb2', btnInk: '#17110c', visitBg: '#e3a24a', visitInk: '#17110c', caseBg: '#17110c', tile: '#211812', tileBig: '#2a1f17', next: '#e3a24a', barText: '#17110c', linkInk: '#efe3cb', ctaInk: '#17110c' },
    noteBg: 'rgba(23,17,12,.78)',
    swatchAt: [132, 130],
    tricks: [
      { title: t("pull a record", "wyciągnij płytę"), desc: t("the week is a crate of records. pull one out and you see what plays that night.", "tydzień to skrzynka płyt. wyciągasz jedną i widzisz, co gra tego wieczoru."), short: t("see what plays tonight", "zobacz, co gra dziś"), img: '/a/l/br-t0-0.webp', frames: ["/a/l/br-t0-0.webp", "/a/l/br-t0-1.webp", "/a/l/br-t0-2.webp"], tags: [t("the crate", "skrzynka"), t("friday", "piątek"), t("tuesday", "wtorek")] },
      { title: t("the menu is a tracklist", "karta to lista utworów"), desc: t("cocktails laid out as sides A to D. hover a track and its glass spins on the label.", "koktajle jako strony A–D. najeżdżasz na utwór, a szklanka kręci się na naklejce płyty."), short: t("sides a to d", "strony a–d"), img: '/a/l/br-t1-0.webp', frames: ["/a/l/br-t1-0.webp", "/a/l/br-t1-1.webp", "/a/l/br-t1-2.webp"], tags: [t("A1 · Valve", "A1 · Lampa"), t("A4 · 93.3", "A4 · 93,3"), t("A6 · Crystal Set", "A6 · Kryształek")] },
      { title: t("the needle walks in", "igła idzie do środka"), desc: t("scroll the page and the tonearm in the corner moves towards the label.", "przewijasz stronę, a ramię gramofonu w rogu przesuwa się w stronę naklejki."), short: t("side a · 3:12", "strona a · 3:12"), img: '/a/l/br-t2-0.webp', frames: ["/a/l/br-t2-0.webp", "/a/l/br-t2-1.webp", "/a/l/br-t2-2.webp"], tags: [t("side A · 3:07", "strona A · 3:07"), t("side B · 13:01", "strona B · 13:01"), t("side B · 21:00", "strona B · 21:00")] },
    ],
    stealNote: t('the bits people screenshot.\nthen: "make it mine"', 'rzeczy, które ludzie screenują.\npotem: „chcę taki”'),
    stealNotePos: { x: 640, y: 360, r: -3 },
    vsNotes: [
      { x: 760, y: 110, r: -3, text: t("the week sits\nin a crate", "tydzień leży\nw skrzynce"), to: [950, 192] },
      { x: 760, y: 700, r: -2, text: t("you can almost hear the crackle", "tu prawie słychać trzaski") },
    ],
    inspectNotes: [
      { x: 400, y: 190, r: -2, text: t("a high-contrast serif,\nlike an old sleeve", "kontrastowy szeryf,\njak stara okładka"), to: [350, 264] },
      { x: 560, y: 440, r: 2, text: t("the italic is\nthe b-side", "kursywa to\nstrona b"), to: [500, 400] },
      { x: 1000, y: 110, r: -2, text: t("labels in mono,\nlike a record label", "etykiety w mono,\njak naklejka płyty"), to: [960, 196] },
      { x: 420, y: 700, r: 0, text: t("walnut + paper.\namber only for what is playing.", "orzech + papier.\nbursztyn tylko do tego, co gra.") },
    ],
    inspectChips: [
      { x: 132, y: 233, text: t("display: bodoni moda", "nagłówek: bodoni moda") },
      { x: 680, y: 430, text: t("body: instrument sans", "tekst: instrument sans") },
      { x: 132, y: 672, text: t("labels: ibm plex mono", "etykiety: ibm plex mono") },
      { x: 850, y: 262, text: t('79'), kind: 'num' },
    ],
    swatches: [
      { name: t("paper", "papier"), hex: '#EFE6D6' },
      { name: t("walnut", "orzech"), hex: '#17110C' },
      { name: t("amber", "bursztyn"), hex: '#B9772C' },
      { name: t("candle", "świeca"), hex: '#E3A24A' },
    ],
    type: [
      { label: t('logo'), sample: '', font: '', size: 0, img: '/a/br-type-logo.webp', imgW: 187 },
      { label: t("display: bodoni moda", "nagłówek: bodoni moda"), sample: '', font: '', size: 0, img: '/a/br-type-display.webp', imgW: 303 },
      { label: t("italic: bodoni moda italic", "kursywa: bodoni moda italic"), sample: '', font: '', size: 0, img: '/a/br-type-italic.webp', imgW: 282 },
      { label: t("body: instrument sans", "tekst: instrument sans"), sample: '', font: '', size: 0, img: '/a/br-type-body.webp', imgW: 209 },
      { label: t("labels: ibm plex mono", "etykiety: ibm plex mono"), sample: '', font: '', size: 0, img: '/a/br-type-mono.webp', imgW: 221 },
    ],
    aa: { font: '', img: '/a/br-type-aa.webp', w: 170 },
    section2: t("the room", "sala"),
    s2: { big: '/a/br-big.webp', small: ['/a/br-s1.webp', '/a/br-s2.webp', '/a/br-s3.webp'], bigNote: t("a record wall,\nnot a playlist", "ściana płyt,\nnie playlista"), smallNote: t("candles and a valve amp\ninstead of a screen", "świece i wzmacniacz lampowy\nzamiast ekranu"), bigBg: '#2a1f17' },
    mock: '/a/mock-br.webp',
    next: { slug: 'pod-zegarem', label: t("next →  pod zegarem, theatre, kraków", "dalej →  pod zegarem, teatr, kraków") },
  },
  {
    slug: 'pod-zegarem',
    outcome: t('Pick your seat on the real seating plan, no call to the box office.', 'Miejsce wybierasz na prawdziwym planie widowni, bez dzwonienia do kasy.'),
    cats: ['out'],
    n: 11,
    name: 'pod zegarem',
    short: 'pz',
    live: '/pod-zegarem/',
    shot: '/w/pod-zegarem-teatr-krakow-projekt-strony.webp',
    phone: '/a/pod-zegarem-teatr-krakow-strona-na-telefon.webp',
    where: t("theatre, kraków", "teatr, kraków"),
    meta: t("theatre, kraków, concept | creative direction, design, code", "teatr, kraków, koncept | creative direction, design, kod"),
    scope: t("theatre, kraków kleparz\nbrand identity, playbill, website, tickets", "teatr, kraków kleparz\nidentyfikacja, afisz, strona, bilety"),
    hoverLine: t("pod zegarem | we start on time  →  click to open", "pod zegarem | zaczynamy punktualnie  →  kliknij, żeby otworzyć"),
    hoverNote: t("move the spotlight, meet the cast", "prowadź reflektor, poznaj zespół"),
    vsLabel: t("vs. a normal theatre", "vs. zwykły teatr"),
    sameLine: t("same play. different website.", "ten sam spektakl. inna strona."),
    c: { bg: '#0e0d0c', ink: '#ece6da', dim: '#8a847b', panel: '#171513', soft: '#1f1c19', window: '#171513', body: '#cfc8bb', btnInk: '#0e0d0c', visitBg: '#a3201f', visitInk: '#ffffff', caseBg: '#0e0d0c', tile: '#171513', tileBig: '#1f1c19', next: '#a3201f', barText: '#0e0d0c', linkInk: '#ece6da', ctaInk: '#0e0d0c' },
    noteBg: 'rgba(14,13,12,.75)',
    swatchAt: [60, 104],
    tricks: [
      { title: t("move the spotlight", "prowadź reflektor"), desc: t("a dark stage. the follow-spot goes where you point and lights whoever stands there.", "ciemna scena. reflektor idzie tam, gdzie wskażesz, i oświetla tego, kto tam stoi."), short: t("meet the company", "poznaj zespół"), img: '/a/l/pz-t0-0.webp', frames: ["/a/l/pz-t0-0.webp", "/a/l/pz-t0-1.webp", "/a/l/pz-t0-2.webp"], tags: [t("Zuzanna Kmita"), t("Michał Pyka"), t("Stefan Kania")] },
      { title: t("curtain up in…", "kurtyna w górę za…"), desc: t("a real clock and a countdown to the next show. we start to the minute.", "prawdziwy zegar i odliczanie do najbliższego spektaklu. zaczynamy co do minuty."), short: t("to the minute", "co do minuty"), img: '/a/l/pz-t1-0.webp', frames: ["/a/l/pz-t1-0.webp"], tags: [t("curtain in 2 d 23 h", "kurtyna za 2 d 23 h")] },
      { title: t("pick your seat", "wybierz miejsce"), desc: t("the whole auditorium on one plan. nothing picked for you, concessions per seat.", "cała widownia na jednym planie. nic nie jest wybrane za ciebie, a przy każdym miejscu widać ulgi."), short: t("row d, seat 7", "rząd d, miejsce 7"), img: '/a/l/pz-t2-0.webp', frames: ["/a/l/pz-t2-0.webp", "/a/l/pz-t2-1.webp", "/a/l/pz-t2-2.webp"], tags: [t("pick an evening", "wybierz wieczór"), t("The Wedding, 19.11", "Wesele, 19.11"), t("3 seats", "3 miejsca")] },
    ],
    stealNote: t('the bits people screenshot.\nthen: "make it mine"', 'rzeczy, które ludzie screenują.\npotem: „chcę taki”'),
    stealNotePos: { x: 640, y: 360, r: -3 },
    vsNotes: [
      { x: 1150, y: 560, r: 2, text: t("the spotlight\nfollows you", "reflektor\nidzie za tobą"), to: [1110, 430] },
      { x: 760, y: 300, r: -2, text: t("you can almost hear the curtain", "tu prawie słychać kurtynę") },
    ],
    inspectNotes: [
      { x: 250, y: 236, r: -2, text: t("a narrow serif,\nlike a printed playbill", "wąski szeryf,\njak drukowany afisz"), to: [380, 210] },
      { x: 760, y: 250, r: 2, text: t("the italic is\nthe stage direction", "kursywa to\ndidaskalia"), to: [820, 212] },
      { x: 1000, y: 330, r: -2, text: t("labels in mono,\nlike a prompt book", "etykiety w mono,\njak egzemplarz inspicjenta"), to: [1250, 232] },
      { x: 200, y: 600, r: 0, text: t("black stage + playbill paper.\nred only for tickets.", "czarna scena + papier afisza.\nczerwień tylko do biletów.") },
    ],
    inspectChips: [
      { x: 300, y: 112, text: t("display: instrument serif", "nagłówek: instrument serif") },
      { x: 60, y: 640, text: t("body: archivo", "tekst: archivo") },
      { x: 1240, y: 198, text: t("labels: jetbrains mono", "etykiety: jetbrains mono") },
      { x: 530, y: 140, text: t('74'), kind: 'num' },
    ],
    swatches: [
      { name: t("paper", "papier"), hex: '#EFE9DD' },
      { name: t("stage black", "czerń sceny"), hex: '#0E0D0C' },
      { name: t("curtain red", "kurtyna"), hex: '#A3201F' },
      { name: t("clock brass", "mosiądz"), hex: '#C8A45A' },
    ],
    type: [
      { label: t('logo'), sample: '', font: '', size: 0, img: '/a/pz-type-logo.webp', imgW: 230 },
      { label: t("display: instrument serif", "nagłówek: instrument serif"), sample: '', font: '', size: 0, img: '/a/pz-type-display.webp', imgW: 243 },
      { label: t("italic: instrument serif italic", "kursywa: instrument serif italic"), sample: '', font: '', size: 0, img: '/a/pz-type-italic.webp', imgW: 272 },
      { label: t("body: archivo", "tekst: archivo"), sample: '', font: '', size: 0, img: '/a/pz-type-body.webp', imgW: 347 },
      { label: t("labels: jetbrains mono", "etykiety: jetbrains mono"), sample: '', font: '', size: 0, img: '/a/pz-type-mono.webp', imgW: 239 },
    ],
    aa: { font: '', img: '/a/pz-type-aa.webp', w: 118 },
    section2: t("backstage", "kulisy"),
    s2: { big: '/a/pz-big.webp', small: ['/a/pz-s1.webp', '/a/pz-s2.webp', '/a/pz-s3.webp'], bigNote: t("the last two and a half hours\nbefore curtain up", "ostatnie dwie i pół godziny\nprzed kurtyną"), smallNote: t("black and white all week,\ncolour on mondays", "cały tydzień czarno-biało,\nw poniedziałki kolor"), bigBg: '#1f1c19' },
    mock: '/a/mock-pz.webp',
    next: { slug: '', label: t("next →  back to the canvas", "dalej →  wróć do wszystkich projektów") },
  },
];

export const bySlug = (s: string) => projects.find((p) => p.slug === s)!;


/** alt text for project screenshots: what it is + the trick, so it is useful for people and for google */
export const altOf = (p: Project, lang: Lang) => lang === 'pl' ? `projekt strony ${p.name} (${p.where.pl}): ${p.hoverNote.pl}` : `website for ${p.name} (${p.where.en}): ${p.hoverNote.en}`;
