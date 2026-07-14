import { useState, useEffect, useRef } from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { MobileNav } from '../components/MobileNav';
import { Icon } from '../components/Icon';
import { Rail, MediaCard, ReelPoster, Top10Card, LiveCard } from '../components/cards';
import { useApp } from '../state/AppContext';
import { useNav } from '../lib/nav';
import { useWidth } from '../lib/useWidth';
import {
  heroSlides, continueWatching, railNew, top10, liveMatches, reelsFeed, highlights,
  railCricket, railRacing, railMostViewed, railNews, languages, tournaments, homeSports,
  allSports, testimonials, leaguesAll, bgOf,
} from '../data/mock-data';

const F = 'var(--font-system)';

export function Home() {
  const app = useApp();
  const nav = useNav();
  const { w, isMobile } = useWidth();
  const [slide, setSlide] = useState(0);
  const [sportsExpanded, setSportsExpanded] = useState(false);

  // Hero auto-advance every ~7s (pauses on hover via the ref check).
  const heroRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const iv = setInterval(() => {
      const el = heroRef.current;
      if (el && (el.matches(':hover') || el.matches(':active'))) return;
      setSlide((s) => (s + 1) % heroSlides.length);
    }, 7000);
    return () => clearInterval(iv);
  }, []);

  // Reviews carousel auto-advance.
  const reviewsRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const iv = setInterval(() => {
      const el = reviewsRef.current;
      if (!el || el.matches(':hover') || el.matches(':active')) return;
      const card = el.firstElementChild as HTMLElement | null;
      const step = card ? card.getBoundingClientRect().width + 20 : 320;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
      el.scrollTo({ left: atEnd ? 0 : el.scrollLeft + step, behavior: 'smooth' });
    }, 3200);
    return () => clearInterval(iv);
  }, []);

  const hero = heroSlides[slide % heroSlides.length];
  const heroDots = heroSlides.map((_, i) => i);
  const openHero = () => {
    const t = hero.target;
    if (t.view === 'match') nav.match(t.match);
    else if (t.view === 'league') nav.league(t.league);
    else nav.video(t.highlight);
  };

  const reviewBasis = w >= 980 ? 'calc((100% - 40px)/3)' : w >= 620 ? 'calc((100% - 20px)/2)' : '86%';
  const sportsCols = w >= 1000 ? 'repeat(5, minmax(0,1fr))' : w >= 640 ? 'repeat(3, minmax(0,1fr))' : 'repeat(2, minmax(0,1fr))';
  const landingSports = sportsExpanded ? allSports : allSports.slice(0, 10);

  const countFor = (name: string) => leaguesAll.filter((l) => l.sport === name).length;

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-app)', paddingBottom: 80 }} className="ae-screen">
      <Header active="home" />

      <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%', padding: 'clamp(20px,3vw,32px) clamp(16px,4vw,40px)' }}>
        {/* greeting + chips */}
        <div style={{ marginBottom: 22 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 14, marginBottom: 14 }}>
            <div>
              <div style={{ font: `500 12px/1 ${F}`, color: 'var(--text-tertiary)', letterSpacing: '.04em', textTransform: 'uppercase', marginBottom: 6 }}>What's on tonight?</div>
              <div style={{ font: `800 24px/1 ${F}`, color: 'var(--text-primary)', letterSpacing: '-.01em' }}>Hey, Aarav 👋</div>
            </div>
            <span onClick={nav.schedule} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, font: `600 13px/1 ${F}`, color: 'var(--accent)', cursor: 'pointer' }}><Icon name="calendar-days" size={15} />Full schedule</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div className="ae-hscroll" style={{ display: 'flex', gap: 9, overflowX: 'auto', padding: '2px 2px 4px', flex: 1, minWidth: 0 }}>
              <span onClick={() => nav.leaguesBrowse('All')} className="h-bright" style={{ display: 'inline-flex', alignItems: 'center', gap: 7, height: 38, padding: '0 16px', borderRadius: 999, background: 'var(--text-primary)', color: 'var(--bg-app)', font: `700 13px/1 ${F}`, cursor: 'pointer', flex: 'none', whiteSpace: 'nowrap' }}><Icon name="layout-grid" size={15} />All</span>
              {homeSports.map((s) => (
                <span key={s.name} onClick={() => nav.leaguesBrowse(s.name)} className="h-accent" style={{ display: 'inline-flex', alignItems: 'center', gap: 7, height: 38, padding: '0 15px', borderRadius: 999, background: 'var(--card)', border: '1px solid var(--border)', color: 'var(--text-secondary)', font: `600 13px/1 ${F}`, cursor: 'pointer', flex: 'none', whiteSpace: 'nowrap' }}>
                  <Icon name={s.icon} size={15} />{s.name}<span style={{ font: `700 10px/1 ${F}`, color: 'var(--text-tertiary)' }}>{countFor(s.name)}</span>
                </span>
              ))}
            </div>
            <button onClick={() => app.setSportPickerOpen(true)} aria-label="Filter sports" className="h-accent" style={{ flex: 'none', display: 'inline-flex', alignItems: 'center', gap: 7, height: 38, padding: '0 15px', borderRadius: 999, background: 'var(--card)', border: '1px solid var(--border)', color: 'var(--text-secondary)', font: `700 13px/1 ${F}`, cursor: 'pointer', whiteSpace: 'nowrap' }}><Icon name="sliders-horizontal" size={15} />Filter</button>
          </div>
        </div>

        {/* HERO SLIDER */}
        <div style={{ marginBottom: 8 }}>
<<<<<<< HEAD
          <div ref={heroRef} style={{ position: 'relative', width: '100%', borderRadius: 20, overflow: 'hidden', background: '#0A0A0F', aspectRatio: '21/9', minHeight: isMobile ? 'clamp(220px,32vw,320px)' : 'clamp(360px,52vw,440px)' }}>
            <div style={{ position: 'absolute', inset: 0, backgroundImage: bgOf(hero.thumb), backgroundSize: 'cover', backgroundPosition: 'center', transition: 'opacity .4s ease' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(100deg,rgba(10,10,15,0.9) 12%,rgba(10,10,15,0.55) 50%,rgba(10,10,15,0.2) 100%)' }} />
            <div style={{ position: 'absolute', inset: 0, padding: isMobile ? '14px' : 'clamp(20px,3vw,40px)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', maxWidth: isMobile ? '100%' : 640 }}>
=======
          <div ref={heroRef} style={{ position: 'relative', borderRadius: 20, overflow: 'hidden', background: '#0A0A0F', aspectRatio: '21/9', minHeight: 'clamp(360px,52vw,440px)' }}>
            <div style={{ position: 'absolute', inset: 0, backgroundImage: bgOf(hero.thumb), backgroundSize: 'cover', backgroundPosition: 'center', transition: 'opacity .4s ease' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(100deg,rgba(10,10,15,0.9) 12%,rgba(10,10,15,0.55) 50%,rgba(10,10,15,0.2) 100%)' }} />
            <div style={{ position: 'absolute', inset: 0, padding: 'clamp(20px,3vw,40px)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', maxWidth: 640 }}>
>>>>>>> d60a72a979a6c5da0874e8b144479f4238e92233
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, height: 24, padding: '0 11px', borderRadius: 999, background: hero.badgeBg, color: '#fff', font: `800 10px/1 ${F}`, letterSpacing: '.14em' }}>{hero.badge}</span>
                <span style={{ font: `700 11px/1 ${F}`, letterSpacing: '.12em', color: 'rgba(255,255,255,0.78)' }}>{hero.kicker}</span>
              </div>
<<<<<<< HEAD
              <h1 style={{ font: isMobile ? '800 22px/1.02 var(--font-display)' : `800 clamp(1.7rem,3.6vw,3rem)/1.02 var(--font-display)`, color: '#fff', margin: 0, textTransform: 'uppercase', textWrap: 'pretty' } as React.CSSProperties}>{hero.title}</h1>
              <p style={{ font: isMobile ? `500 13px/1.4 ${F}` : `500 clamp(13px,1.4vw,15px)/1.5 ${F}`, color: 'rgba(255,255,255,0.82)', margin: '12px 0 0', maxWidth: isMobile ? '100%' : '48ch', textWrap: 'pretty' } as React.CSSProperties}>{hero.sub}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: isMobile ? 14 : 22 }}>
                <button onClick={openHero} className="h-bright" style={{ display: 'inline-flex', alignItems: 'center', gap: 9, border: 'none', cursor: 'pointer', font: isMobile ? `700 14px/1 ${F}` : `700 15px/1 ${F}`, color: '#fff', background: 'var(--grad-brand)', padding: isMobile ? '10px 16px' : '15px 26px', borderRadius: 12, boxShadow: '0 8px 20px rgba(255,107,26,.36)' }}><Icon name="play" size={18} />{hero.cta}</button>
                <button onClick={nav.plans} style={{ display: 'inline-flex', alignItems: 'center', gap: 9, cursor: 'pointer', font: isMobile ? `700 14px/1 ${F}` : `700 15px/1 ${F}`, color: '#fff', background: 'rgba(255,255,255,0.16)', border: '1px solid rgba(255,255,255,0.35)', padding: isMobile ? '10px 14px' : '15px 22px', borderRadius: 12 }}><Icon name="plus" size={17} />Watchlist</button>
              </div>
            </div>
            <div style={{ position: 'absolute', right: isMobile ? 12 : 'clamp(16px,3vw,30px)', bottom: isMobile ? 12 : 'clamp(16px,3vw,30px)', display: 'flex', gap: 7 }}>
=======
              <h1 style={{ font: `800 clamp(1.7rem,3.6vw,3rem)/1.02 var(--font-display)`, color: '#fff', margin: 0, textTransform: 'uppercase', textWrap: 'pretty' } as React.CSSProperties}>{hero.title}</h1>
              <p style={{ font: `500 clamp(13px,1.4vw,15px)/1.5 ${F}`, color: 'rgba(255,255,255,0.82)', margin: '12px 0 0', maxWidth: '48ch', textWrap: 'pretty' } as React.CSSProperties}>{hero.sub}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 22 }}>
                <button onClick={openHero} className="h-bright" style={{ display: 'inline-flex', alignItems: 'center', gap: 9, border: 'none', cursor: 'pointer', font: `700 15px/1 ${F}`, color: '#fff', background: 'var(--grad-brand)', padding: '15px 26px', borderRadius: 12, boxShadow: '0 8px 20px rgba(255,107,26,.36)' }}><Icon name="play" size={18} />{hero.cta}</button>
                <button onClick={nav.plans} style={{ display: 'inline-flex', alignItems: 'center', gap: 9, cursor: 'pointer', font: `700 15px/1 ${F}`, color: '#fff', background: 'rgba(255,255,255,0.16)', border: '1px solid rgba(255,255,255,0.35)', padding: '15px 22px', borderRadius: 12 }}><Icon name="plus" size={17} />Watchlist</button>
              </div>
            </div>
            <div style={{ position: 'absolute', right: 'clamp(16px,3vw,30px)', bottom: 'clamp(16px,3vw,30px)', display: 'flex', gap: 7 }}>
>>>>>>> d60a72a979a6c5da0874e8b144479f4238e92233
              {heroDots.map((i) => (
                <button key={i} onClick={() => setSlide(i)} style={{ cursor: 'pointer', border: 'none', width: i === slide % heroSlides.length ? 26 : 6, height: 6, borderRadius: 999, background: i === slide % heroSlides.length ? '#fff' : 'rgba(255,255,255,0.45)', padding: 0 }} />
              ))}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(28px,3.5vw,40px)', marginTop: 'clamp(28px,3.5vw,40px)' }}>
          <Rail title="Continue watching" action="View all history" onAction={() => nav.collection('history')}>
            {continueWatching.map((c, i) => <MediaCard key={i} thumb={c.thumb} title={c.title} meta={c.meta} onClick={() => (c.live ? nav.match(liveMatches[0]) : nav.video({ title: c.title, meta: c.meta, thumb: c.thumb, duration: c.duration }))} />)}
          </Rail>

          <Rail title="New on Adiyogi Emperia" action="See all" onAction={() => nav.collection('highlights')}>
            {railNew.map((c) => <MediaCard key={c.id} thumb={c.thumb} title={c.title} meta={c.meta} duration={c.duration} premium={c.premium} onClick={() => nav.video(c)} />)}
          </Rail>

          <div>
            <Rail title="Top 10 in India today" action="See all" onAction={() => nav.collection('highlights')} gap={8}>
              {top10.map((t) => <Top10Card key={t.rank} rank={t.rank} thumb={t.thumb} onClick={() => nav.video({ title: t.title, meta: t.meta, thumb: t.thumb, duration: t.duration })} />)}
            </Rail>
          </div>

          <Rail title="Live now" action="See all" onAction={() => nav.collection('live')}>
            {liveMatches.map((m, i) => <LiveCard key={i} m={m} onClick={() => nav.match(m)} />)}
          </Rail>

          <Rail title="Trending reels" action="Open feed" onAction={() => nav.reels(0)} gap={12}>
            {reelsFeed.map((r, i) => <ReelPoster key={i} thumb={r.thumb} title={r.title} views={r.views} onClick={() => nav.reels(i)} />)}
          </Rail>

          <Rail title="Highlights" action="See all" onAction={() => nav.collection('highlights')}>
            {highlights.map((c) => <MediaCard key={c.id} thumb={c.thumb} title={c.title} meta={c.meta} duration={c.duration} premium={c.premium} onClick={() => nav.video(c)} />)}
          </Rail>

          <Rail title="Cricket right now" action="See all" onAction={() => nav.collection('highlights')}>
            {railCricket.map((c) => <MediaCard key={c.id} thumb={c.thumb} title={c.title} meta={c.meta} duration={c.duration} premium={c.premium} onClick={() => nav.video(c)} />)}
          </Rail>

          <Rail title="Racing & Motorsport" action="See all" onAction={() => nav.collection('highlights')}>
            {railRacing.map((c) => <MediaCard key={c.id} thumb={c.thumb} title={c.title} meta={c.meta} duration={c.duration} premium={c.premium} onClick={() => nav.video(c)} />)}
          </Rail>

          <Rail title="Most viewed this week" action="See all" onAction={() => nav.collection('highlights')}>
            {railMostViewed.map((c) => <MediaCard key={c.id} thumb={c.thumb} title={c.title} meta={c.meta} duration={c.duration} premium={c.premium} onClick={() => nav.video(c)} />)}
          </Rail>

          {/* Latest news */}
          <Rail title="Latest news" action="All news" onAction={() => nav.story(railNews[0])}>
            {railNews.map((n, i) => (
              <div key={i} className="h-op" onClick={() => nav.story(n)} style={{ flex: '0 0 clamp(240px,64vw,290px)', cursor: 'pointer' }}>
                <div style={{ position: 'relative', borderRadius: 12, overflow: 'hidden', aspectRatio: '16/9', background: '#0A0A0F' }}>
                  <div style={{ position: 'absolute', inset: 0, opacity: 0.88, backgroundImage: bgOf(n.thumb), backgroundSize: 'cover', backgroundPosition: 'center' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(10,10,15,0) 45%,rgba(10,10,15,0.72))' }} />
                  <span style={{ position: 'absolute', left: 10, top: 10, display: 'inline-flex', alignItems: 'center', gap: 5, height: 20, padding: '0 8px', borderRadius: 999, background: 'var(--live)', color: '#fff', font: `800 8px/1 ${F}`, letterSpacing: '.12em' }}><span style={{ width: 4, height: 4, borderRadius: '50%', background: '#fff', animation: 'ae-pulse 1.1s ease-in-out infinite' }} />LIVE</span>
                </div>
                <div style={{ font: `800 9px/1 ${F}`, letterSpacing: '.12em', color: 'var(--accent)', margin: '9px 0 5px' }}>{n.tag}</div>
                <div style={{ font: `700 13px/1.3 ${F}`, color: 'var(--text-primary)', textWrap: 'pretty' } as React.CSSProperties}>{n.title}</div>
              </div>
            ))}
          </Rail>

          {/* Browse by language */}
          <Rail title="Browse by language" gap={12}>
            {languages.map((l, i) => (
              <div key={i} className="h-bright" onClick={() => nav.leaguesBrowse('All')} style={{ flex: '0 0 clamp(150px,40vw,180px)', position: 'relative', height: 92, borderRadius: 14, overflow: 'hidden', cursor: 'pointer', background: l.grad }}>
                <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 18px' }}>
                  <span style={{ font: `800 22px/1 var(--font-display)`, color: '#fff' }}>{l.native}</span>
                  <span style={{ font: `600 11px/1 ${F}`, color: 'rgba(255,255,255,0.85)', marginTop: 6, letterSpacing: '.04em' }}>{l.name}</span>
                </div>
                <Icon name="arrow-right" size={16} style={{ position: 'absolute', right: 14, top: 14, color: 'rgba(255,255,255,0.8)' }} />
              </div>
            ))}
          </Rail>

          {/* Tournaments & leagues */}
          <Rail title="Tournaments & leagues" action="Browse all" onAction={() => nav.leaguesBrowse()}>
            {tournaments.map((t, i) => (
              <div key={i} className="h-card-soft" onClick={() => nav.league(t)} style={{ flex: '0 0 clamp(230px,60vw,270px)', borderRadius: 14, overflow: 'hidden', cursor: 'pointer', background: 'var(--card)', border: '1px solid var(--border)' }}>
                <div style={{ position: 'relative', aspectRatio: '16/9', background: '#0A0A0F' }}>
                  <div style={{ position: 'absolute', inset: 0, opacity: 0.85, backgroundImage: bgOf(t.img), backgroundSize: 'cover', backgroundPosition: 'center' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(10,10,15,0.05),rgba(10,10,15,0.8))' }} />
                  <span style={{ position: 'absolute', left: 12, bottom: 10, font: `800 9px/1 ${F}`, letterSpacing: '.1em', color: '#fff' }}>{t.sport}</span>
                </div>
                <div style={{ padding: '14px 16px' }}>
                  <div style={{ font: `700 14px/1.25 ${F}`, color: 'var(--text-primary)', textWrap: 'pretty' } as React.CSSProperties}>{t.name}</div>
                  <div style={{ font: `500 11px/1 ${F}`, color: 'var(--text-tertiary)', marginTop: 6 }}>{t.dates}</div>
                </div>
              </div>
            ))}
          </Rail>

          {/* Go Pro banner */}
          <div style={{ position: 'relative', borderRadius: 20, overflow: 'hidden', background: '#100C1A', padding: 'clamp(24px,3.5vw,40px)', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 24, justifyContent: 'space-between' }}>
            <div style={{ position: 'absolute', left: '12%', top: -60, width: 360, height: 320, borderRadius: '50%', background: 'radial-gradient(circle,rgba(255,107,26,0.5),rgba(255,107,26,0) 62%)', filter: 'blur(10px)', pointerEvents: 'none' }} />
            <div style={{ position: 'relative', flex: '1 1 360px', minWidth: 'min(100%,360px)' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, font: `800 10px/1 ${F}`, letterSpacing: '.14em', color: '#1A1206', background: 'var(--grad-premium)', padding: '7px 12px', borderRadius: 999 }}>GO PRO</div>
              <div style={{ font: `800 clamp(1.4rem,2.4vw,2rem)/1.1 var(--font-display)`, color: '#fff', margin: '14px 0 8px', textTransform: 'uppercase' }}>Ad-free. Full HD. Every match.</div>
              <div style={{ font: `500 14px/1.5 ${F}`, color: 'rgba(255,255,255,0.72)', maxWidth: '46ch' }}>Unlock 4K streams, multi-cam angles and every league pass — from just ₹83/mo on the annual plan.</div>
            </div>
            <button onClick={nav.plans} className="h-bright7" style={{ position: 'relative', flex: 'none', display: 'inline-flex', alignItems: 'center', gap: 9, border: 'none', cursor: 'pointer', font: `700 15px/1 ${F}`, color: '#fff', background: 'var(--grad-brand)', padding: '16px 28px', borderRadius: 13, boxShadow: '0 10px 24px rgba(255,107,26,.4)' }}>View plans<Icon name="arrow-right" size={17} /></button>
          </div>

          {/* Sports we cover */}
          <div>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12, marginBottom: 14 }}>
              <h2 style={{ font: `800 clamp(1.15rem,2vw,1.4rem)/1 var(--font-display)`, color: 'var(--text-primary)', margin: 0, textTransform: 'uppercase', letterSpacing: '.02em' }}>Sports we cover</h2>
              <span className="h-underline" onClick={() => nav.leaguesBrowse('All')} style={{ font: `700 12px/1 ${F}`, color: 'var(--accent)', cursor: 'pointer' }}>See all</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: sportsCols, gap: 14 }}>
              {landingSports.map((s) => (
                <div key={s.name} className="h-accent-border" style={{ position: 'relative', background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 14, padding: '22px 16px', textAlign: 'center', overflow: 'hidden' }}>
                  {s.hot && <span style={{ position: 'absolute', top: 10, right: 10, font: `800 8px/1 ${F}`, letterSpacing: '.1em', color: '#fff', background: 'var(--live)', padding: '4px 6px', borderRadius: 6 }}>HOT</span>}
                  <div style={{ width: 50, height: 50, borderRadius: 14, background: 'var(--grad-brand)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px', boxShadow: '0 6px 14px rgba(255,107,26,.24)' }}><Icon name={s.icon} size={24} color="#fff" /></div>
                  <div style={{ font: `700 15px/1.2 ${F}`, color: 'var(--text-primary)' }}>{s.name}</div>
                  <div style={{ font: `600 10px/1.2 ${F}`, color: 'var(--accent)', marginTop: 6, textTransform: 'uppercase', letterSpacing: '.04em' }}>{s.tag}</div>
                  <div className="ae-tnum" style={{ font: `500 11px/1 ${F}`, color: 'var(--text-tertiary)', marginTop: 4 }}>{s.leagues} leagues</div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: 24 }}>
              <button onClick={() => setSportsExpanded((v) => !v)} className="h-accent" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, cursor: 'pointer', font: `700 14px/1 ${F}`, color: 'var(--text-primary)', background: 'var(--card)', border: '1.5px solid var(--border-strong)', padding: '14px 26px', borderRadius: 12 }}>
                {sportsExpanded ? 'Show fewer sports' : `Show all ${allSports.length} sports`}<Icon name={sportsExpanded ? 'chevron-up' : 'chevron-down'} size={16} />
              </button>
            </div>
          </div>

          {/* What fans are saying */}
          <div>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12, marginBottom: 14 }}>
              <h2 style={{ font: `800 clamp(1.15rem,2vw,1.4rem)/1 var(--font-display)`, color: 'var(--text-primary)', margin: 0, textTransform: 'uppercase', letterSpacing: '.02em' }}>What fans are saying</h2>
            </div>
            <div ref={reviewsRef} className="ae-hscroll" style={{ display: 'flex', gap: 20, overflowX: 'auto', padding: '4px 2px 8px' }}>
              {testimonials.map((t, i) => (
                <div key={i} className="h-card" style={{ flex: `0 0 ${reviewBasis}`, background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 18, padding: '26px 24px', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ font: `700 16px/1 ${F}`, color: 'var(--premium)', letterSpacing: 3, marginBottom: 16 }}>★★★★★</div>
                  <p style={{ font: `500 15px/1.6 ${F}`, color: 'var(--text-primary)', margin: 0, flex: 1, textWrap: 'pretty' } as React.CSSProperties}>&ldquo;{t.quote}&rdquo;</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 22 }}>
                    <div style={{ width: 44, height: 44, borderRadius: '50%', flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', font: `800 15px/1 var(--font-display)`, color: '#fff', background: t.bg }}>{t.initials}</div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ font: `700 14px/1.2 ${F}`, color: 'var(--text-primary)' }}>{t.name}</div>
                      <div style={{ font: `500 12px/1.2 ${F}`, color: 'var(--text-tertiary)', marginTop: 3 }}>{t.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* NEWSLETTER */}
      <section style={{ borderTop: '1px solid var(--border-subtle)', background: 'linear-gradient(180deg,var(--bg-app),var(--card))' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%', padding: 'clamp(40px,6vw,64px) clamp(16px,4vw,40px)', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'clamp(24px,4vw,48px)', justifyContent: 'space-between' }}>
          <div style={{ flex: '1 1 420px', minWidth: 'min(100%,420px)' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, font: `700 11px/1 ${F}`, letterSpacing: '.14em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: 12 }}><Icon name="mail" size={15} />Match-day newsletter</div>
            <h2 style={{ font: `800 clamp(1.5rem,2.6vw,2.1rem)/1.08 var(--font-display)`, color: 'var(--text-primary)', margin: 0, textTransform: 'uppercase', letterSpacing: '.01em' }}>Never miss a fixture</h2>
            <p style={{ font: `500 14.5px/1.6 ${F}`, color: 'var(--text-secondary)', margin: '12px 0 0', maxWidth: '46ch', textWrap: 'pretty' } as React.CSSProperties}>Weekly highlights, live-match reminders and exclusive fan offers — straight to your inbox. No spam, unsubscribe anytime.</p>
          </div>
          <div style={{ flex: '0 1 440px', width: '100%', minWidth: 'min(100%,320px)' }}>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <div style={{ flex: '1 1 200px', display: 'flex', alignItems: 'center', gap: 10, background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, padding: '0 16px', height: 54 }}>
                <Icon name="mail" size={18} color="var(--text-tertiary)" />
                <input type="email" placeholder="you@email.com" style={{ flex: 1, minWidth: 0, border: 'none', outline: 'none', background: 'transparent', font: `500 14px/1 ${F}`, color: 'var(--text-primary)' }} />
              </div>
              <button onClick={() => app.showToast('Subscribed — check your inbox')} className="h-bright" style={{ flex: 'none', display: 'inline-flex', alignItems: 'center', gap: 8, border: 'none', cursor: 'pointer', font: `700 14px/1 ${F}`, color: '#fff', background: 'var(--grad-brand)', padding: '0 24px', height: 54, borderRadius: 12, boxShadow: '0 8px 20px rgba(255,107,26,.32)' }}>Subscribe<Icon name="arrow-right" size={16} /></button>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 14, font: `500 12px/1.4 ${F}`, color: 'var(--text-tertiary)' }}><Icon name="shield-check" size={14} color="var(--success)" />Joined by 2M+ fans across India</div>
          </div>
        </div>
      </section>

      <Footer />
      <MobileNav active="home" />
    </div>
  );
}
