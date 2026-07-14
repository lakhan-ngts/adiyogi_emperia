/**
 * Mock data layer (README §8) — the single swappable place all content lives.
 * Everything here is hardcoded/dummy; the future Node.js + MongoDB backend can
 * replace these exports with REST calls without touching any UI component.
 *
 * NOTE: data only — no click handlers. Navigation is wired in components using
 * the route helpers in src/lib/nav.ts, so the data stays pure and portable.
 */

export const ASSET = (p: string) => `/assets/${p}`;
export const bgOf = (url: string) => `url('${url}')`;

/** Money formatting helper — Indian grouping. GST is 18% in checkout (§8). */
export const fmt = (n: number) => '₹' + n.toLocaleString('en-IN');
export const GST_RATE = 0.18;

/** Dummy signed-in user identity (§8). */
export const USER = {
  name: 'Aarav Mehta',
  firstName: 'Aarav',
  initials: 'AM',
  email: 'aarav@gmail.com',
  phone: '+91 98765 43210',
  avatarBg: 'var(--grad-brand)',
};

/* ------------------------------------------------------------------ *
 * Types
 * ------------------------------------------------------------------ */
export interface Match {
  league: string;
  sport: string;
  a: string;
  an: string;
  as: string;
  b: string;
  bn: string;
  bs: string;
  meta: string;
  venue: string;
  thumb: string;
}
export interface Highlight {
  id: string;
  title: string;
  duration: string;
  meta: string;
  thumb: string;
  premium: boolean;
  sport: string;
}
export interface Reel {
  source: string;
  title: string;
  views: string;
  thumb: string;
}
export interface NewsItem {
  tag: string;
  title: string;
  meta: string;
  author: string;
  thumb: string;
}
export interface League {
  code: string;
  name: string;
  sport: string;
  dates: string;
  c: string;
  img: string;
  live: boolean;
  teams: number;
  matches: number;
}
export interface Plan {
  id: 'free' | 'pro' | 'annual';
  label: string;
  icon: string;
  tagline: string;
  price: string;
  period: string;
  priceSub: string;
  badge: string;
  save: string;
  featured: boolean;
  plain: boolean;
  cta: string;
  features: string[];
}
export interface Pass {
  id: string;
  icon: string;
  label: string;
  price: string;
  unit: string;
  blurb: string;
  chip: string;
}

/* ------------------------------------------------------------------ *
 * Live / upcoming / highlights
 * ------------------------------------------------------------------ */
export const liveMatches: Match[] = [
  { league: 'BHARAT T20 · M34', sport: 'Cricket', a: 'MUM', an: 'Mumbai Mavericks', as: '186/4', b: 'DC', bn: 'Delhi Dynamos', bs: '174/9', meta: '18.2 ov · MUM need 9', venue: 'Wankhede, Mumbai', thumb: ASSET('hero/hero-maharaja.webp') },
  { league: 'VEER KABADDI · SF', sport: 'Kabaddi', a: 'PAT', an: 'Patna Pacers', as: '34', b: 'BEN', bn: 'Bengal Brawlers', bs: '31', meta: '2nd half · 6:12 left', venue: 'Patliputra, Patna', thumb: ASSET('img/highlight-3.jpg') },
];

export const upcoming = [
  { league: 'HERO ISL', a: 'BFC', an: 'Bengaluru United', b: 'MCFC', bn: 'Mumbai City', time: '7:30', day: 'TODAY', meta: 'Today · Kanteerava' },
  { league: 'BHARAT T20 · M35', a: 'RCB', an: 'Royal Bengaluru', b: 'CSK', bn: 'Chennai Super', time: '8:00', day: 'TOM', meta: 'Tomorrow · Chinnaswamy' },
];

export const highlights: Highlight[] = [
  { id: 'h1', title: 'WI seal the series — winning moments', duration: '3:42', meta: '1.2M views · 2h', thumb: ASSET('img/wi-celebration.webp'), premium: false, sport: 'Cricket' },
  { id: 'h2', title: 'Final-over drama — Jabalpur Lions T10', duration: '4:26', meta: '640K views · 1d', thumb: ASSET('img/lions-match.webp'), premium: false, sport: 'Cricket' },
  { id: 'h3', title: 'Lights out at Silverstone — race recap', duration: '6:03', meta: '880K views · 5h', thumb: ASSET('img/f1-lewis.webp'), premium: false, sport: 'Formula 1' },
  { id: 'h4', title: 'Match of the week — full replay', duration: '1:42:00', meta: 'Premium', thumb: ASSET('img/cricket-field.webp'), premium: true, sport: 'Cricket' },
  { id: 'h5', title: 'Azerbaijan GP — every overtake', duration: '5:18', meta: '720K views · 8h', thumb: ASSET('img/f1-azerbaijan.webp'), premium: false, sport: 'Formula 1' },
  { id: 'h6', title: 'Patna Pacers raid masterclass', duration: '2:54', meta: '410K views · 3h', thumb: ASSET('img/lions-match.webp'), premium: false, sport: 'Kabaddi' },
  { id: 'h7', title: 'Maharaja Trophy — man of the match', duration: '3:05', meta: '295K views · 6h', thumb: ASSET('img/maharaja-wide.webp'), premium: false, sport: 'Cricket' },
  { id: 'h8', title: 'Valencia MotoGP — final three laps', duration: '5:12', meta: '533K views · 1d', thumb: ASSET('img/motogp-valencia.webp'), premium: false, sport: 'MotoGP' },
  { id: 'h9', title: 'F1 Academy Zandvoort — feature race', duration: '9:40', meta: '188K views · 2d', thumb: ASSET('img/f1-academy-zandvoort.webp'), premium: false, sport: 'Formula 1' },
  { id: 'h10', title: 'ISL top 10 goals of the month', duration: '7:20', meta: '512K views · 4h', thumb: ASSET('img/highlight-2.jpg'), premium: false, sport: 'Football' },
  { id: 'h11', title: 'DTM Masters — touring car thriller', duration: '6:44', meta: '204K views · 1d', thumb: ASSET('img/dtm-poster.webp'), premium: true, sport: 'Motorsport' },
  { id: 'h12', title: 'WISL series wrap — best of Day 2', duration: '8:54', meta: '367K views · 12h', thumb: ASSET('img/wisl-poster.webp'), premium: false, sport: 'Cricket' },
];

/* ------------------------------------------------------------------ *
 * Standings / sports
 * ------------------------------------------------------------------ */
export const standings = [
  { p: 1, code: 'MUM', name: 'Mumbai Mavericks', played: 12, w: 9, pts: 18, nrr: '+1.42' },
  { p: 2, code: 'RCB', name: 'Royal Bengaluru', played: 12, w: 8, pts: 16, nrr: '+0.88' },
  { p: 3, code: 'CSK', name: 'Chennai Super', played: 12, w: 7, pts: 14, nrr: '+0.41' },
  { p: 4, code: 'DC', name: 'Delhi Dynamos', played: 12, w: 6, pts: 12, nrr: '-0.12' },
  { p: 5, code: 'KOL', name: 'Kolkata Tigers', played: 12, w: 5, pts: 10, nrr: '-0.34' },
].map((t) => ({ ...t, rankColor: t.p <= 4 ? 'var(--success)' : 'var(--text-secondary)' }));

/** All sports for the browse picker / favourite-sport combobox. */
export const allSports = [
  { name: 'Cricket', icon: 'circle-dot', tag: 'National', leagues: 14, hot: true },
  { name: 'Kabaddi', icon: 'shield-half', tag: 'Indian', leagues: 6, hot: true },
  { name: 'Kho Kho', icon: 'footprints', tag: 'Indian', leagues: 3, hot: true },
  { name: 'Football', icon: 'circle', tag: 'ISL & more', leagues: 8, hot: false },
  { name: 'Hockey', icon: 'target', tag: 'National', leagues: 4, hot: false },
  { name: 'Wrestling', icon: 'swords', tag: 'Dangal', leagues: 3, hot: false },
  { name: 'Badminton', icon: 'feather', tag: 'PBL', leagues: 3, hot: false },
  { name: 'Table Tennis', icon: 'disc', tag: 'UTT', leagues: 2, hot: false },
  { name: 'Volleyball', icon: 'volleyball', tag: 'PVL', leagues: 2, hot: false },
  { name: 'Basketball', icon: 'volleyball', tag: 'NBA & INBL', leagues: 4, hot: false },
  { name: 'Tennis', icon: 'circle-dashed', tag: 'ATP · Slams', leagues: 5, hot: false },
  { name: 'Formula 1', icon: 'gauge', tag: 'International', leagues: 1, hot: true },
  { name: 'Athletics', icon: 'medal', tag: 'Track & Field', leagues: 2, hot: false },
  { name: 'Boxing', icon: 'dumbbell', tag: 'International', leagues: 3, hot: false },
  { name: 'Chess', icon: 'crown', tag: 'GCL · Tata', leagues: 2, hot: false },
  { name: 'Esports', icon: 'gamepad-2', tag: 'BGMI & more', leagues: 4, hot: false },
];

/* ------------------------------------------------------------------ *
 * Plans / passes / FAQs
 * ------------------------------------------------------------------ */
export const plans: Plan[] = [
  { id: 'free', label: 'Free', icon: 'circle-play', tagline: 'Get a feel for it', price: '₹0', period: 'forever', priceSub: 'No card needed', badge: '', save: '', featured: false, plain: true, cta: 'Start free', features: ['Live scores + commentary', 'Daily highlights (480p)', 'Ad-supported'] },
  { id: 'pro', label: 'Pro Monthly', icon: 'zap', tagline: 'Most fans pick this', price: '₹149', period: '/ mo', priceSub: 'Billed monthly · cancel anytime', badge: 'MOST POPULAR', save: '', featured: true, plain: false, cta: 'Go Pro', features: ['Every match, Full HD', 'Ad-free reels & player', 'Picture-in-Picture mode', 'Cancel anytime'] },
  { id: 'annual', label: 'Pro Annual', icon: 'crown', tagline: 'Best value', price: '₹999', period: '/ yr', priceSub: 'Just ₹83/mo · billed yearly', badge: '', save: 'SAVE 44%', featured: false, plain: true, cta: 'Go Annual', features: ['Everything in Pro', '4K streams (where avail.)', 'Exclusive Bharat Cup pass', 'Priority support'] },
];
export const planNums: Record<string, number> = { free: 0, pro: 149, annual: 999 };

export const passes: Pass[] = [
  { id: 'match', icon: 'ticket', label: 'Match Pass', price: '₹29', unit: 'per match', blurb: 'Unlock one live match in Full HD — no subscription.', chip: '' },
  { id: 'day', icon: 'sun', label: 'Day Pass', price: '₹49', unit: 'for 24 hours', blurb: 'Every live match, all day. Great for a big match-day.', chip: '' },
  { id: 'league', icon: 'trophy', label: 'League Pass', price: '₹199', unit: 'full season', blurb: 'One tournament, every game, start to final. Ad-free.', chip: 'POPULAR' },
  { id: 'sport', icon: 'medal', label: 'Sport Pass', price: '₹349', unit: 'per season', blurb: 'Everything in a sport — all its leagues & tours.', chip: '' },
];
export const passNums: Record<string, number> = { match: 29, day: 49, league: 199, sport: 349 };

export const faqs = [
  { q: 'How do I watch a live match?', a: 'Open any match card marked LIVE — the stream starts instantly in the match centre. Pro members watch in Full HD with no ads.' },
  { q: 'Can I cancel my subscription anytime?', a: 'Yes. Go to Profile → Manage subscription → Cancel. You keep Pro benefits until the end of your billing period.' },
  { q: 'How many devices can I use?', a: 'Your account works on up to 4 devices, with 2 simultaneous streams on Pro plans.' },
];

/* ------------------------------------------------------------------ *
 * Home rails
 * ------------------------------------------------------------------ */
export const continueWatching = [
  { title: 'MUM vs DC — 1st innings', meta: 'Resume · 42 min left', prog: 62, thumb: ASSET('img/maharaja-wide.webp'), live: true, duration: '5:08' },
  { title: 'WI vs SL — Day 2, final session', meta: 'Resume · 18 min left', prog: 30, thumb: ASSET('img/wi-banner.webp'), live: true, duration: '5:08' },
  { title: 'British GP — race highlights', meta: 'Resume · 2 min left', prog: 80, thumb: ASSET('img/f1-track.webp'), live: false, duration: '5:08' },
];

export const reelsFeed: Reel[] = [
  { source: 'Madhya Pradesh League', title: 'MPL opening ceremony — first look', views: '1.2M', thumb: ASSET('img/mpl-poster.webp') },
  { source: 'WISL Test Series', title: 'WI vs SL — the decisive final hour', views: '890K', thumb: ASSET('img/wisl-poster.webp') },
  { source: 'Future Star U-15', title: 'The next generation takes the stage', views: '610K', thumb: ASSET('img/future-star.webp') },
  { source: 'Formula 1', title: 'Lights out at the Azerbaijan GP', views: '2.1M', thumb: ASSET('img/f1-azerbaijan.webp') },
  { source: 'MotoGP', title: 'Valencia delivers again', views: '1.5M', thumb: ASSET('img/motogp-valencia.webp') },
];

export const news: (NewsItem & { authorInitials: string; lede: string })[] = [
  { tag: 'CRICKET', title: 'Mavericks seal playoff berth with clinical win over Delhi', meta: '2h ago · Bharat Cup', author: 'Rohan Kadam', thumb: ASSET('img/cricket-poster.webp') },
  { tag: 'CRICKET', title: 'West Indies wrap up the series with a day to spare', meta: '5h ago · WISL Tests', author: 'Sneha Iyer', thumb: ASSET('img/wi-celebration.webp') },
  { tag: 'FORMULA 1', title: 'Hamilton headlines a home crowd at the British GP', meta: '1d ago · F1', author: 'Arjun Rao', thumb: ASSET('img/f1-lewis.webp') },
].map((n) => ({
  ...n,
  authorInitials: n.author.split(' ').map((x) => x[0]).join(''),
  lede: n.title + ' — in a performance that had the home crowd roaring from the first minute to the last.',
}));

export const languages = [
  { name: 'Hindi', native: 'हिन्दी' }, { name: 'English', native: 'English' }, { name: 'Tamil', native: 'தமிழ்' },
  { name: 'Telugu', native: 'తెలుగు' }, { name: 'Kannada', native: 'ಕನ್ನಡ' }, { name: 'Marathi', native: 'मराठी' }, { name: 'Bengali', native: 'বাংলা' },
].map((l, i) => ({
  ...l,
  grad: ['linear-gradient(135deg,#FF9456,#E85A0C)', 'linear-gradient(135deg,#4B9FE1,#2A6FDB)', 'linear-gradient(135deg,#5BC98A,#1F8A5B)', 'linear-gradient(135deg,#C77DFF,#7C3AED)', 'linear-gradient(135deg,#FFD166,#E8A00C)', 'linear-gradient(135deg,#FF7A9C,#E63950)', 'linear-gradient(135deg,#63D2C4,#0E9AA7)'][i % 7],
}));

/* Derived home rails (distinct ordering so each rail feels different, per §3.1). */
export const railNew = highlights.slice(0, 6);
export const railMostViewed = highlights.slice(6).concat(highlights.slice(0, 6)).reverse();
export const railCricket = highlights.filter((h) => h.sport === 'Cricket');
export const railRacing = highlights.filter((h) => ['Formula 1', 'MotoGP', 'Motorsport'].includes(h.sport));
export const railNews = news;

const top10Posters = ['maharaja-wide', 'wi-banner', 'lions-match', 'f1-lewis', 'cricket-field', 'motogp-valencia', 'mpl-poster', 'wisl-poster', 'cricket-poster', 'f1-azerbaijan'];
const top10Titles = ['Maharaja Trophy Final', 'WI vs SL — Test Series', 'Jabalpur Lions T10', 'British GP Highlights', 'Match of the Week', 'Valencia MotoGP', 'MPL Opening Night', 'WISL Series Wrap', 'Bharat Cup Classics', 'Azerbaijan GP'];
export const top10 = top10Posters.map((p, i) => ({
  rank: i + 1,
  title: top10Titles[i],
  thumb: ASSET('img/' + p + '.webp'),
  meta: (12 - i) + '.' + i + 'M views',
  duration: '4:0' + (i % 6),
}));

/** Home sport chips (browse-by-sport rail). */
export const homeSports = [
  { name: 'Cricket', icon: 'circle-dot' },
  { name: 'Kabaddi', icon: 'shield-half' },
  { name: 'Football', icon: 'circle' },
  { name: 'Formula 1', icon: 'gauge' },
  { name: 'MotoGP', icon: 'bike' },
  { name: 'Motorsport', icon: 'flag' },
  { name: 'Golf', icon: 'flag-triangle-right' },
];

/** Home hero slides (live / featured / trending). */
export const homeHeroSlides = [
  { key: 'live', badge: 'LIVE', badgeBg: 'var(--live)', kicker: 'BHARAT T20 · M34 · WANKHEDE', title: 'Mumbai Mavericks vs Delhi Dynamos', sub: '186/4 · 174/9 — Mumbai need 9 from 10 balls', thumb: ASSET('img/match-hero.jpg'), cta: 'Watch live', target: { view: 'match', match: liveMatches[0] } as const },
];

/* ------------------------------------------------------------------ *
 * Leagues / schedule
 * ------------------------------------------------------------------ */
export const leaguesAll: League[] = [
  { code: 'MHT', name: 'Maharaja Trophy KSCA T20', sport: 'Cricket', dates: 'Aug 12 — Sep 4', c: '#E63946', img: ASSET('img/maharaja-wide.webp'), live: true, teams: 8, matches: 34 },
  { code: 'SCL', name: 'Shpageeza Cricket League', sport: 'Cricket', dates: 'Jul 1 — Jul 18', c: '#7C3AED', img: ASSET('hero/hero-shpageeza-orange.webp'), live: true, teams: 6, matches: 23 },
  { code: 'BHT', name: 'Bharat Cup T20', sport: 'Cricket', dates: 'Mar 22 — May 26', c: '#FF6B1A', img: ASSET('img/cricket-field.webp'), live: true, teams: 10, matches: 74 },
  { code: 'VEER', name: 'Veer Kabaddi', sport: 'Kabaddi', dates: 'Apr 4 — Jun 2', c: '#16A34A', img: ASSET('img/highlight-3.jpg'), live: true, teams: 8, matches: 44 },
  { code: 'F1', name: 'Formula 1 — British GP', sport: 'Formula 1', dates: 'Jul 4 — Jul 6', c: '#E10600', img: ASSET('img/f1-lewis.webp'), live: true, teams: 10, matches: 3 },
  { code: 'WISL', name: 'WISL Test Series', sport: 'Cricket', dates: 'Jul 20 — Aug 14', c: '#7F1D1D', img: ASSET('img/wi-banner.webp'), live: false, teams: 2, matches: 3 },
  { code: 'MPL', name: 'Madhya Pradesh League', sport: 'Cricket', dates: 'Jun 14 — Jul 9', c: '#0E7490', img: ASSET('img/mpl-poster.webp'), live: false, teams: 6, matches: 21 },
  { code: 'U15', name: 'Future Star U-15 Championship', sport: 'Cricket', dates: 'Sep 2 — Sep 20', c: '#16A34A', img: ASSET('img/future-star.webp'), live: false, teams: 12, matches: 28 },
  { code: 'JRL', name: 'Jabalpur Lions T10', sport: 'Cricket', dates: 'Oct 3 — Oct 12', c: '#B45309', img: ASSET('img/lions-match.webp'), live: false, teams: 6, matches: 17 },
  { code: 'ISL', name: 'Hero ISL S12', sport: 'Football', dates: 'Sep 13 — Apr 28', c: '#00A8CC', img: ASSET('img/highlight-2.jpg'), live: false, teams: 12, matches: 95 },
  { code: 'F1AZ', name: 'Formula 1 — Azerbaijan GP', sport: 'Formula 1', dates: 'Sep 19 — Sep 21', c: '#E10600', img: ASSET('img/f1-azerbaijan.webp'), live: false, teams: 10, matches: 3 },
  { code: 'F1A', name: 'F1 Academy — Zandvoort', sport: 'Formula 1', dates: 'Aug 29 — Aug 31', c: '#BE185D', img: ASSET('img/f1-academy-zandvoort.webp'), live: false, teams: 6, matches: 2 },
  { code: 'MGP', name: 'MotoGP — Valencia', sport: 'MotoGP', dates: 'Nov 14 — Nov 16', c: '#DC2626', img: ASSET('img/motogp-valencia.webp'), live: false, teams: 11, matches: 3 },
  { code: 'DTM', name: 'DTM — Lausitzring', sport: 'Motorsport', dates: 'Aug 22 — Aug 24', c: '#111827', img: ASSET('img/dtm-poster.webp'), live: false, teams: 9, matches: 2 },
  { code: 'GOLF', name: 'International Golf Series', sport: 'Golf', dates: 'Jul 10 — Jul 13', c: '#15803D', img: ASSET('img/golf.webp'), live: false, teams: 32, matches: 4 },
];
export const tournaments = [leaguesAll[0], leaguesAll[1], leaguesAll[2], leaguesAll[3], leaguesAll[4]];
export const leagueSports = ['All', 'Cricket', 'Kabaddi', 'Football', 'Formula 1', 'MotoGP', 'Motorsport', 'Golf'];

const sportIcon: Record<string, string> = { Cricket: 'circle-dot', Kabaddi: 'shield-half', Football: 'circle', 'Formula 1': 'gauge', MotoGP: 'bike', Motorsport: 'flag', Golf: 'flag-triangle-right' };
const scheduleSportsList = leaguesAll.map((l) => l.sport).filter((s, i, a) => a.indexOf(s) === i);
export const scheduleGroups = scheduleSportsList.map((sp) => {
  const items = leaguesAll.filter((l) => l.sport === sp);
  return { sport: sp, icon: sportIcon[sp] || 'trophy', count: items.length, countLabel: items.length + (items.length === 1 ? ' event' : ' events'), items };
});

/* Home hero featured/trending slides derive from tournaments + highlights. */
export const homeHeroExtra = [
  { key: 'featured', badge: 'FEATURED', badgeBg: 'var(--accent)', kicker: tournaments[0].sport.toUpperCase() + ' · SEASON 2026', title: tournaments[0].name, sub: `${tournaments[0].teams} teams · ${tournaments[0].matches} matches · ${tournaments[0].dates}`, thumb: tournaments[0].img, cta: 'Explore league', target: { view: 'league', league: tournaments[0] } as const },
  { key: 'trending', badge: 'TRENDING', badgeBg: 'var(--premium)', kicker: 'HIGHLIGHTS · MOST WATCHED', title: highlights[0].title, sub: highlights[0].meta + ' · Official HD highlight', thumb: highlights[0].thumb, cta: 'Watch highlight', target: { view: 'video', highlight: highlights[0] } as const },
];
export const heroSlides = [homeHeroSlides[0], ...homeHeroExtra];

/* ------------------------------------------------------------------ *
 * Match centre data
 * ------------------------------------------------------------------ */
export const commentary = [
  { ov: '18.2', run: '4', big: true, txt: 'FOUR! Sharma makes room and carves it past point — the crowd is up!' },
  { ov: '18.1', run: '1', big: false, txt: 'Full and straight, tucked to mid-on for a quick single.' },
  { ov: '17.6', run: '6', big: true, txt: 'SIX! Length ball dispatched over deep midwicket. Massive hit.' },
  { ov: '17.5', run: 'W', big: true, wicket: true, txt: 'WICKET! Slower ball does the trick, holes out to long-off. Big blow.' },
  { ov: '17.4', run: '2', big: false, txt: 'Worked into the leg side, they come back for the second.' },
  { ov: '17.3', run: '0', big: false, txt: 'Beaten! Quicker one nips away past the outside edge.' },
].map((c) => {
  let runBg = 'var(--sunken)', runColor = 'var(--text-secondary)';
  if ((c as { wicket?: boolean }).wicket) { runBg = 'var(--live)'; runColor = '#fff'; }
  else if (c.run === '6') { runBg = 'var(--success)'; runColor = '#fff'; }
  else if (c.run === '4') { runBg = 'var(--accent-soft)'; runColor = 'var(--accent)'; }
  return { ...c, runBg, runColor };
});

export const scorecard = [
  { name: 'R. Sharma', how: 'not out', r: '72', b: '41', sr: '175.6' },
  { name: 'S. Yadav', how: 'c long-off b Nair', r: '48', b: '29', sr: '165.5' },
  { name: 'T. Varma', how: 'run out', r: '31', b: '22', sr: '140.9' },
  { name: 'H. Pandya', how: 'not out', r: '18', b: '9', sr: '200.0' },
];

export const topPerformers = [
  { code: 'MUM', name: 'R. Sharma', role: 'Mumbai Mavericks', stat: '82', bg: '#FF6B1A' },
  { code: 'DC', name: 'K. Yadav', role: 'Delhi Dynamos', stat: '3/24', bg: '#00A8CC' },
  { code: 'MUM', name: 'J. Bumrah', role: 'Mumbai Mavericks', stat: '2/19', bg: '#16A34A' },
];

export const leagueFixtures = [
  { day: 'TODAY', time: '7:30', a: 'MUM', b: 'DC', venue: 'Wankhede', live: true },
  { day: 'TOM', time: '8:00', a: 'RCB', b: 'CSK', venue: 'Chinnaswamy', live: false },
  { day: 'FRI', time: '7:30', a: 'KOL', b: 'MUM', venue: 'Eden Gardens', live: false },
  { day: 'SAT', time: '3:30', a: 'DC', b: 'RCB', venue: 'Kotla', live: false },
];
export const leagueResults = [
  { a: 'MUM', as: '186/4', b: 'DC', bs: '178/9', result: 'Mumbai won by 8 runs' },
  { a: 'CSK', as: '164/6', b: 'KOL', bs: '160/8', result: 'Chennai won by 4 runs' },
];

/* ------------------------------------------------------------------ *
 * Collection screens: watch history + live/upcoming
 * ------------------------------------------------------------------ */
export const historyRaw = [
  { group: 'Today', title: 'MUM vs DC — 1st innings', meta: 'Bharat T20 · Watched 2h ago', prog: 62, thumb: ASSET('img/maharaja-wide.webp'), live: true, duration: '5:00' },
  { group: 'Today', title: 'WI vs SL — Day 2, final session', meta: 'WISL · Watched 4h ago', prog: 30, thumb: ASSET('img/wi-banner.webp'), live: true, duration: '5:00' },
  { group: 'Today', title: 'British GP — race highlights', meta: 'Formula 1 · Watched 6h ago', prog: 80, thumb: ASSET('img/f1-track.webp'), live: false, duration: '6:03' },
  { group: 'Today', title: 'Azerbaijan GP — lights out', meta: 'Formula 1 · Watched 7h ago', prog: 100, thumb: ASSET('img/f1-azerbaijan.webp'), live: false, duration: '4:18' },
  { group: 'Today', title: 'MPL — Jabalpur Lions batting collapse', meta: 'Madhya Pradesh League · Watched 8h ago', prog: 55, thumb: ASSET('img/lions-match.webp'), live: false, duration: '7:02' },
  { group: 'Today', title: 'Cricket field classics — top 10 catches', meta: 'Bharat Cup · Watched 9h ago', prog: 100, thumb: ASSET('img/cricket-field.webp'), live: false, duration: '5:48' },
  { group: 'Yesterday', title: 'WI seal the series — winning moments', meta: 'WISL · Watched yesterday', prog: 100, thumb: ASSET('img/wi-celebration.webp'), live: false, duration: '3:42' },
  { group: 'Yesterday', title: 'Final-over drama — Jabalpur Lions T10', meta: 'MPL · Watched yesterday', prog: 100, thumb: ASSET('img/lions-match.webp'), live: false, duration: '4:26' },
  { group: 'Yesterday', title: 'Lewis on pole — qualifying recap', meta: 'Formula 1 · Watched yesterday', prog: 100, thumb: ASSET('img/f1-lewis.webp'), live: false, duration: '6:11' },
  { group: 'Yesterday', title: 'Valencia MotoGP — final laps', meta: 'MotoGP · Watched yesterday', prog: 88, thumb: ASSET('img/motogp-valencia.webp'), live: false, duration: '5:12' },
  { group: 'Yesterday', title: 'Maharaja Trophy — man of the match', meta: 'KSCA T20 · Watched yesterday', prog: 100, thumb: ASSET('img/maharaja-wide.webp'), live: false, duration: '3:05' },
  { group: 'Yesterday', title: 'WISL poster review — series wrap', meta: 'WISL · Watched yesterday', prog: 40, thumb: ASSET('img/wisl-poster.webp'), live: false, duration: '8:54' },
  { group: 'Earlier', title: 'MPL opening ceremony — first look', meta: 'Madhya Pradesh League · 3 days ago', prog: 45, thumb: ASSET('img/mpl-poster.webp'), live: false, duration: '8:20' },
  { group: 'Earlier', title: 'Valencia delivers again', meta: 'MotoGP · 4 days ago', prog: 100, thumb: ASSET('img/motogp-valencia.webp'), live: false, duration: '5:12' },
  { group: 'Earlier', title: 'F1 Academy — Zandvoort feature race', meta: 'F1 Academy · 5 days ago', prog: 100, thumb: ASSET('img/f1-academy-zandvoort.webp'), live: false, duration: '9:40' },
  { group: 'Earlier', title: 'Cricket poster stories — the week in Tests', meta: 'Bharat Cup · 6 days ago', prog: 20, thumb: ASSET('img/cricket-poster.webp'), live: false, duration: '11:02' },
].map((h) => ({ ...h, started: h.prog > 0 && h.prog < 100, done: h.prog >= 100 }));

export const collLiveRaw = [
  { sport: 'Cricket', league: 'BHARAT T20 · M34', a: 'MUM', an: 'Mumbai Mavericks', as: '186/4', b: 'DC', bn: 'Delhi Dynamos', bs: '174/9', meta: '18.2 ov · MUM need 9', venue: 'Wankhede, Mumbai', thumb: ASSET('hero/hero-maharaja.webp') },
  { sport: 'Kabaddi', league: 'VEER KABADDI · SF', a: 'PAT', an: 'Patna Pacers', as: '34', b: 'BEN', bn: 'Bengal Brawlers', bs: '31', meta: '2nd half · 6:12 left', venue: 'Patliputra, Patna', thumb: ASSET('img/highlight-3.jpg') },
  { sport: 'Cricket', league: 'WISL TEST · DAY 2', a: 'WI', an: 'West Indies', as: '312', b: 'SL', bn: 'Sri Lanka', bs: '208/6', meta: 'Session 3 · WI lead by 104', venue: 'Kingston', thumb: ASSET('img/wi-banner.webp') },
  { sport: 'Formula 1', league: 'FORMULA 1 · PRACTICE 2', a: 'VER', an: 'Verstappen', as: 'P1', b: 'HAM', bn: 'Hamilton', bs: 'P2', meta: 'Lap 24 · Silverstone', venue: 'Silverstone', thumb: ASSET('hero/hero-f1-uk.webp') },
  { sport: 'MotoGP', league: 'MOTOGP · RACE', a: 'BAG', an: 'Bagnaia', as: 'P1', b: 'MAR', bn: 'Márquez', bs: 'P2', meta: 'Lap 18/27 · Valencia', venue: 'Valencia', thumb: ASSET('img/motogp-valencia.webp') },
];

export const collUpcomingRaw = [
  { sport: 'Football', league: 'HERO ISL', a: 'BFC', an: 'Bengaluru United', b: 'MCFC', bn: 'Mumbai City', time: '7:30 PM', day: 'TODAY', meta: 'Kanteerava, Bengaluru', thumb: ASSET('img/match-hero.jpg') },
  { sport: 'Cricket', league: 'BHARAT T20 · M35', a: 'RCB', an: 'Royal Bengaluru', b: 'CSK', bn: 'Chennai Super', time: '8:00 PM', day: 'TOM', meta: 'Chinnaswamy, Bengaluru', thumb: ASSET('img/cricket-poster.webp') },
  { sport: 'Formula 1', league: 'FORMULA 1 · QUALIFYING', a: 'GRID', an: 'Qualifying', b: '', bn: '', time: '5:00 PM', day: 'SAT', meta: 'Silverstone Circuit', thumb: ASSET('img/f1-track.webp') },
  { sport: 'Kabaddi', league: 'VEER KABADDI · FINAL', a: 'PAT', an: 'Patna Pacers', b: 'JAI', bn: 'Jaipur Pink', time: '9:00 PM', day: 'TOM', meta: 'Patliputra, Patna', thumb: ASSET('img/highlight-4.jpg') },
];

/* ------------------------------------------------------------------ *
 * Comments (story + video seeds), notifications, settings option lists
 * ------------------------------------------------------------------ */
export interface Comment { id: string; name: string; initials: string; bg: string; time: string; text: string; likes: number; liked?: boolean; }

export const storyCommentsSeed: Comment[] = [
  { id: 'sc1', name: 'Priya Sharma', initials: 'PS', bg: '#00A8CC', time: '2h ago', text: 'What a run of form! The bowling has been absolutely clinical in the death overs.', likes: 24, liked: false },
  { id: 'sc2', name: 'Karan Patel', initials: 'KP', bg: '#16A34A', time: '4h ago', text: 'Booked my tickets for the knockout already. This team is special this season.', likes: 11, liked: false },
  { id: 'sc3', name: 'Neha Reddy', initials: 'NR', bg: '#D88A0F', time: '6h ago', text: 'The captain’s leadership under pressure is what sets them apart. Well deserved.', likes: 7, liked: false },
];
export const vidCommentsSeed: Comment[] = [
  { id: 'vc1', name: 'Sahil Gupta', initials: 'SG', bg: '#00A8CC', time: '1h ago', text: 'That finish gave me chills — replayed it five times already!', likes: 42, liked: false },
  { id: 'vc2', name: 'Ananya Das', initials: 'AD', bg: '#16A34A', time: '3h ago', text: 'The camera work on this clip is top class. Feels like being in the stands.', likes: 18, liked: false },
];

export const notifPrefsDef = [
  { k: 'start', label: 'Match start', desc: 'When a match you follow goes live' },
  { k: 'scores', label: 'Score alerts', desc: 'Wickets, goals & key moments' },
  { k: 'highlights', label: 'New highlights', desc: 'When highlights drop for your teams' },
  { k: 'offers', label: 'Offers & promotions', desc: 'Plan discounts and pass deals' },
];
export const settingTogglesDef = [
  { k: 'autoplay', label: 'Autoplay next video', desc: 'Play the next highlight automatically' },
  { k: 'saver', label: 'Data saver', desc: 'Stream at 480p on mobile data' },
];

export const notifsRaw = [
  { id: 'n1', group: 'Today', icon: 'radio', color: 'var(--live)', tint: 'rgba(230,57,70,.12)', title: 'BFC vs MCFC is about to start', body: 'Hero ISL · Kickoff in 30 minutes', time: '2m', target: { view: 'match', match: liveMatches[0] } as const },
  { id: 'n2', group: 'Today', icon: 'zap', color: 'var(--accent)', tint: 'var(--accent-soft)', title: 'WICKET! Delhi strike back', body: 'Bharat T20 · MUM 186/5 in 18.2 ov', time: '12m', target: { view: 'match', match: liveMatches[0] } as const },
  { id: 'n3', group: 'Today', icon: 'clapperboard', color: '#2563EB', tint: 'rgba(37,99,235,.12)', title: 'British GP race highlights are live', body: 'Formula 1 · 6:03 · Full HD', time: '1h', target: { view: 'reels', index: 3 } as const },
  { id: 'n4', group: 'Earlier', icon: 'crown', color: '#B8860B', tint: 'rgba(184,134,11,.14)', title: 'Go Annual and save 44%', body: 'Limited-time offer on the annual pass', time: '1d', target: { view: 'plans' } as const },
  { id: 'n5', group: 'Earlier', icon: 'trophy', color: 'var(--success)', tint: 'rgba(22,163,74,.12)', title: 'Chennai beat Kolkata by 4 runs', body: 'Bharat T20 · Match 33 result', time: '1d', target: { view: 'leagues' } as const },
];
export const notifInitRead: Record<string, boolean> = { n4: true, n5: true };

export const vidQualityOpts = [
  { id: 'auto', label: 'Auto', desc: 'Adjusts to your connection (up to 4K)' },
  { id: '4k', label: '4K Ultra HD', desc: 'Highest quality · ~7 GB/hr' },
  { id: '1080', label: 'Full HD · 1080p', desc: 'Great quality · ~3 GB/hr' },
  { id: '720', label: 'HD · 720p', desc: 'Balanced · ~1.5 GB/hr' },
  { id: '480', label: 'Data saver · 480p', desc: 'Lowest data use · ~0.7 GB/hr' },
];
/** App language — English + Hindi only (intentional, §3.11). */
export const appLangOpts = [
  { id: 'English', label: 'English', desc: 'English' },
  { id: 'Hindi', label: 'हिन्दी', desc: 'Hindi' },
];
export const commLangOpts = [
  { id: 'English', label: 'English', desc: 'Default commentary' },
  { id: 'Hindi', label: 'हिन्दी', desc: 'Hindi commentary' },
  { id: 'Tamil', label: 'தமிழ்', desc: 'Tamil commentary' },
  { id: 'Telugu', label: 'తెలుగు', desc: 'Telugu commentary' },
  { id: 'Kannada', label: 'ಕನ್ನಡ', desc: 'Kannada commentary' },
];
/** Region / timezone — IST only (intentional, §3.11). */
export const tzOpts = [{ id: 'IST', label: 'India Standard Time', desc: 'GMT+5:30 · Mumbai, Delhi' }];

export const devicesSeed = [
  { id: 'd1', name: 'Chrome · Windows', meta: 'Mumbai, IN · This device', icon: 'monitor', current: true },
  { id: 'd2', name: 'Adiyogi Emperia · Android', meta: 'Pune, IN · 2 days ago', icon: 'smartphone', current: false },
  { id: 'd3', name: 'Smart TV · Android TV', meta: 'Mumbai, IN · 1 week ago', icon: 'tv', current: false },
];

/* ------------------------------------------------------------------ *
 * Watchlist seed (savedMap), testimonials, ticket categories, search seeds
 * ------------------------------------------------------------------ */
export interface SavedItem { title: string; meta: string; thumb: string; duration: string; }
export const savedMapSeed: Record<string, SavedItem> = {
  'WI seal the series — winning moments': { title: 'WI seal the series — winning moments', meta: 'WISL · Highlight · 3:42', thumb: ASSET('img/wi-celebration.webp'), duration: '3:42' },
  'British GP — race highlights': { title: 'British GP — race highlights', meta: 'Formula 1 · Highlight · 6:03', thumb: ASSET('img/f1-lewis.webp'), duration: '6:03' },
};

export const testimonials = [
  { quote: 'Ball-by-ball scoring is instant and the stream never buffers. I catch every Bharat T20 game on my phone on the commute home.', name: 'Aarav Mehta', role: 'Mumbai · Pro member', initials: 'AM', bg: '#FF6B1A' },
  { quote: 'Finally kabaddi and kho kho in proper HD, all in one place. The reminders mean I never miss a Patna Pacers match.', name: 'Divya Nair', role: 'Kochi · Annual member', initials: 'DN', bg: '#00A8CC' },
  { quote: 'The single-match pass is perfect — I only pay for the F1 races I actually watch, and the latency on 4G is unreal.', name: 'Rohit Verma', role: 'Pune · Match-pass fan', initials: 'RV', bg: '#16A34A' },
  { quote: 'Multi-cam angles during MotoGP and the live commentary make it feel like I am at the circuit. Worth every rupee.', name: 'Sana Kapoor', role: 'Delhi · Annual member', initials: 'SK', bg: '#E63946' },
  { quote: 'I run a sports café and the Sport Pass covers a whole league season. My customers stay for every over now.', name: 'Imran Sheikh', role: 'Hyderabad · Sport-pass owner', initials: 'IS', bg: '#D88A0F' },
  { quote: 'The Shorts feed is addictive — I get every wicket and goal within seconds. Best sports app I have used in years.', name: 'Meera Iyer', role: 'Bengaluru · Pro member', initials: 'MI', bg: '#7C3AED' },
];

export const ticketCats = ['Playback', 'Billing', 'Account', 'Content', 'Other'];
export const recentSearches = ['Maharaja Trophy', 'MUM vs DC', 'Formula 1', 'Kabaddi'];
export const trendingSearches = ['Bharat Cup', 'WI vs SL', 'MotoGP', 'Hero ISL', 'Shpageeza'];

/** Profile menu rows. */
export const profileMenu = [
  { icon: 'bookmark', label: 'Watchlist', meta: '4 saved', k: 'watchlist' },
  { icon: 'bell', label: 'Notifications', meta: 'On', k: 'notifications' },
  { icon: 'credit-card', label: 'Manage subscription', meta: 'Pro Annual', k: 'subscription', sub: true },
  { icon: 'settings', label: 'Settings', meta: '', k: 'settings' },
  { icon: 'circle-help', label: 'Help & support', meta: '', k: 'help' },
];
