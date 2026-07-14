import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { BackHeader } from '../components/Header';
import { Icon } from '../components/Icon';
import { useApp } from '../state/AppContext';
import { useNav, useRouteState } from '../lib/nav';
import { tournaments, leaguesAll, standings, leagueFixtures, leagueResults, highlights, liveMatches, bgOf, type League as LeagueType } from '../data/mock-data';

const F = 'var(--font-system)';
type Tab = 'all' | 'standings' | 'fixtures' | 'results' | 'highlights';

export function League() {
  const app = useApp();
  const nav = useNav();
  const params = useParams();
  const routeLeague = useRouteState<LeagueType>('league');
  const lg = routeLeague || leaguesAll.find((l) => l.code.toLowerCase() === params.id) || tournaments[0];
  const [tab, setTab] = useState<Tab>('all');

  const show = (t: Tab) => tab === 'all' || tab === t;
  const tabBtn = (t: Tab, label: string) => (
    <button key={t} onClick={() => setTab(t)} style={{ border: 'none', background: 'none', cursor: 'pointer', font: `${tab === t ? 700 : 600} 14px/1 ${F}`, color: tab === t ? 'var(--accent)' : 'var(--text-secondary)', padding: '16px 14px', borderBottom: `2px solid ${tab === t ? 'var(--accent)' : 'transparent'}` }}>{label}</button>
  );
  const sectionH = (t: string) => <h3 style={{ font: `800 15px/1 var(--font-display)`, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '.04em', margin: tab === 'all' ? '36px 0 14px' : '0 0 14px' }}>{t}</h3>;

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-app)', paddingBottom: 40 }} className="ae-screen">
      <BackHeader />
      {/* hero */}
      <div style={{ position: 'relative', background: '#0A0A0F', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: bgOf(lg.img), backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.45 }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg,rgba(10,10,15,0.95) 20%,rgba(10,10,15,0.6) 70%,rgba(232,90,12,0.28) 100%)' }} />
        <div style={{ position: 'relative', maxWidth: 1200, margin: '0 auto', width: '100%', padding: 'clamp(28px,4vw,44px) clamp(16px,4vw,40px)', display: 'flex', alignItems: 'center', gap: 20 }}>
          <span style={{ width: 64, height: 64, borderRadius: 16, background: lg.c, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', font: `800 16px/1 var(--font-display)`, flex: 'none', boxShadow: '0 10px 24px rgba(0,0,0,.4)' }}>{lg.code}</span>
          <div>
            <div style={{ font: `700 11px/1 ${F}`, letterSpacing: '.12em', color: 'var(--ae-orange-300)', textTransform: 'uppercase', marginBottom: 8 }}>{lg.sport} · Season 2026</div>
            <h1 style={{ font: `800 clamp(1.8rem,3.6vw,2.8rem)/1 var(--font-display)`, color: '#fff', margin: 0, textTransform: 'uppercase' }}>{lg.name}</h1>
            <div style={{ font: `500 13px/1 ${F}`, color: 'rgba(255,255,255,0.75)', marginTop: 10 }}>{lg.dates}</div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%', padding: '0 clamp(16px,4vw,40px)' }}>
        {lg.live && (
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16, background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 16, padding: 14, margin: '20px 0 6px' }}>
            <div style={{ position: 'relative', width: 150, aspectRatio: '16/9', borderRadius: 10, overflow: 'hidden', background: '#0A0A0F', flex: 'none' }}>
              <div style={{ position: 'absolute', inset: 0, backgroundImage: bgOf(lg.img), backgroundSize: 'cover', backgroundPosition: 'center' }} />
              <span style={{ position: 'absolute', left: 6, top: 6, display: 'inline-flex', alignItems: 'center', gap: 4, height: 18, padding: '0 6px', borderRadius: 999, background: 'var(--live)', color: '#fff', font: `800 8px/1 ${F}`, letterSpacing: '.12em' }}><span style={{ width: 4, height: 4, borderRadius: '50%', background: '#fff', animation: 'ae-pulse 1.1s ease-in-out infinite' }} />LIVE</span>
            </div>
            <div style={{ flex: 1, minWidth: 200 }}>
              <div style={{ font: `700 10px/1 ${F}`, letterSpacing: '.12em', color: 'var(--live)', marginBottom: 6 }}>LIVE NOW · MATCH 34</div>
              <div style={{ font: `700 16px/1.2 ${F}`, color: 'var(--text-primary)' }}>Mumbai Mavericks vs Delhi Dynamos</div>
              <div className="ae-tnum" style={{ font: `500 12px/1 ${F}`, color: 'var(--text-tertiary)', marginTop: 6 }}>186/4 · 174/9 — MUM need 9 from 10</div>
            </div>
            <button onClick={() => nav.match(liveMatches[0])} className="h-bright" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, border: 'none', cursor: 'pointer', font: `700 14px/1 ${F}`, color: '#fff', background: 'var(--grad-live)', padding: '14px 22px', borderRadius: 11, boxShadow: '0 8px 18px rgba(230,57,70,.3)' }}><Icon name="play" size={16} />Watch live</button>
          </div>
        )}

        <div style={{ display: 'flex', gap: 6, borderBottom: '1px solid var(--border-subtle)', margin: '0 0 24px', flexWrap: 'wrap' }}>
          {tabBtn('all', 'All')}{tabBtn('standings', 'Standings')}{tabBtn('fixtures', 'Fixtures')}{tabBtn('results', 'Results')}{tabBtn('highlights', 'Highlights')}
        </div>

        {show('standings') && (
          <>
            {sectionH('Standings')}
            <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 16, overflow: 'hidden', maxWidth: 760 }}>
<<<<<<< HEAD
              <div style={{ display: 'grid', gridTemplateColumns: '34px minmax(0,1fr) 44px 44px 56px', gap: 10, padding: '14px 18px', background: 'var(--sunken)', font: `700 10px/1 ${F}`, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--text-tertiary)' }}><span>#</span><span>Team</span><span style={{ textAlign: 'center' }}>P</span><span style={{ textAlign: 'center' }}>W</span><span style={{ textAlign: 'right' }}>Pts</span></div>
              {standings.map((t) => (
                <div key={t.code} style={{ display: 'grid', gridTemplateColumns: '34px minmax(0,1fr) 44px 44px 56px', gap: 10, padding: '15px 18px', borderBottom: '1px solid var(--border-subtle)', alignItems: 'center' }}>
=======
              <div style={{ display: 'grid', gridTemplateColumns: '34px 1fr 44px 44px 56px', gap: 10, padding: '14px 18px', background: 'var(--sunken)', font: `700 10px/1 ${F}`, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--text-tertiary)' }}><span>#</span><span>Team</span><span style={{ textAlign: 'center' }}>P</span><span style={{ textAlign: 'center' }}>W</span><span style={{ textAlign: 'right' }}>Pts</span></div>
              {standings.map((t) => (
                <div key={t.code} style={{ display: 'grid', gridTemplateColumns: '34px 1fr 44px 44px 56px', gap: 10, padding: '15px 18px', borderBottom: '1px solid var(--border-subtle)', alignItems: 'center' }}>
>>>>>>> d60a72a979a6c5da0874e8b144479f4238e92233
                  <span className="ae-tnum" style={{ font: `800 15px/1 var(--font-display)`, color: t.rankColor }}>{t.p}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}><span style={{ width: 30, height: 30, borderRadius: 8, background: 'var(--sunken)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', font: `700 11px/1 var(--font-display)`, color: 'var(--text-primary)', flex: 'none' }}>{t.code}</span><div style={{ minWidth: 0 }}><div style={{ font: `700 13px/1.1 ${F}`, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t.name}</div><div className="ae-tnum" style={{ font: `500 10px/1 ${F}`, color: 'var(--text-tertiary)', marginTop: 3 }}>NRR {t.nrr}</div></div></div>
                  <span className="ae-tnum" style={{ font: `500 13px/1 ${F}`, color: 'var(--text-secondary)', textAlign: 'center' }}>{t.played}</span>
                  <span className="ae-tnum" style={{ font: `500 13px/1 ${F}`, color: 'var(--text-secondary)', textAlign: 'center' }}>{t.w}</span>
                  <span className="ae-tnum" style={{ font: `800 16px/1 var(--font-display)`, color: 'var(--text-primary)', textAlign: 'right' }}>{t.pts}</span>
                </div>
              ))}
            </div>
          </>
        )}

        {show('fixtures') && (
          <>
            {sectionH('Fixtures')}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 760 }}>
              {leagueFixtures.map((f, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 16, background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 14, padding: 16 }}>
                  <div style={{ width: 54, height: 54, borderRadius: 12, background: 'var(--sunken)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><span style={{ font: `600 9px/1 ${F}`, color: 'var(--text-tertiary)', letterSpacing: '.06em' }}>{f.day}</span><span className="ae-tnum" style={{ font: `800 15px/1 var(--font-display)`, marginTop: 3 }}>{f.time}</span></div>
                  <div style={{ flex: 1 }}><div style={{ font: `700 15px/1.2 ${F}`, color: 'var(--text-primary)' }}>{f.a} vs {f.b}</div><div style={{ font: `500 12px/1 ${F}`, color: 'var(--text-tertiary)', marginTop: 5 }}>{f.venue}</div></div>
                  {f.live ? (
                    <button onClick={() => nav.match(liveMatches[0])} style={{ border: 'none', cursor: 'pointer', font: `700 12px/1 ${F}`, color: '#fff', background: 'var(--grad-live)', padding: '11px 16px', borderRadius: 10 }}>Watch</button>
                  ) : (
                    <button onClick={() => app.showToast('Reminder set — we’ll ping you')} aria-label="Set reminder" className="h-accent-border" style={{ border: '1px solid var(--border)', background: 'var(--card)', cursor: 'pointer', width: 40, height: 40, borderRadius: 10, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="bell" size={16} color="var(--accent)" /></button>
                  )}
                </div>
              ))}
            </div>
          </>
        )}

        {show('results') && (
          <>
            {sectionH('Results')}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 760 }}>
              {leagueResults.map((r, i) => (
                <div key={i} style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 14, padding: 16 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}><div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}><span style={{ font: `700 14px/1 ${F}`, color: 'var(--text-primary)' }}>{r.a}</span><span className="ae-tnum" style={{ font: `800 16px/1 var(--font-display)`, color: 'var(--text-primary)' }}>{r.as}</span></div><span style={{ font: `600 11px/1 ${F}`, color: 'var(--text-tertiary)' }}>vs</span><div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}><span className="ae-tnum" style={{ font: `800 16px/1 var(--font-display)`, color: 'var(--text-primary)' }}>{r.bs}</span><span style={{ font: `700 14px/1 ${F}`, color: 'var(--text-primary)' }}>{r.b}</span></div></div>
                  <div style={{ font: `600 12px/1 ${F}`, color: 'var(--success)', marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--border-subtle)', textAlign: 'center' }}>{r.result}</div>
                </div>
              ))}
            </div>
          </>
        )}

        {show('highlights') && (
          <>
            {sectionH('Highlights')}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))', gap: 14, maxWidth: 980, paddingBottom: 40 }}>
              {highlights.map((h) => (
                <div key={h.id} onClick={() => nav.video(h)} className="h-op" style={{ cursor: 'pointer' }}>
                  <div style={{ position: 'relative', borderRadius: 12, overflow: 'hidden', aspectRatio: '16/9', background: '#0A0A0F' }}>
                    <div style={{ position: 'absolute', inset: 0, opacity: 0.85, backgroundImage: bgOf(h.thumb), backgroundSize: 'cover', backgroundPosition: 'center' }} />
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(10,10,15,0) 40%,rgba(10,10,15,0.7) 100%)' }} />
                    <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', width: 44, height: 44, borderRadius: '50%', background: 'rgba(255,255,255,0.16)', backdropFilter: 'blur(6px)', border: '1px solid rgba(255,255,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="play" size={20} color="#fff" /></div>
                    <span className="ae-tnum" style={{ position: 'absolute', right: 8, bottom: 8, font: `700 10px/1 ${F}`, color: '#fff', background: 'rgba(10,10,15,0.75)', padding: '4px 7px', borderRadius: 6 }}>{h.duration}</span>
                  </div>
                  <div style={{ font: `600 13px/1.35 ${F}`, color: 'var(--text-primary)', margin: '10px 0 3px', textWrap: 'pretty' } as React.CSSProperties}>{h.title}</div>
                  <div className="ae-tnum" style={{ font: `500 11px/1 ${F}`, color: 'var(--text-tertiary)' }}>{h.meta}</div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
