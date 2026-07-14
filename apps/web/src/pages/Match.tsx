import { useState } from 'react';
import { BackHeader } from '../components/Header';
import { Icon } from '../components/Icon';
import { PlayerShell } from '../components/ui';
import { MediaCard, Rail } from '../components/cards';
import { GoProCard } from '../components/GoProCard';
import { useApp } from '../state/AppContext';
import { useNav, useRouteState, shareNow } from '../lib/nav';
import {
  liveMatches, commentary, scorecard, topPerformers, collUpcomingRaw, highlights, tournaments, homeSports, leaguesAll, bgOf,
  type Match as MatchType,
} from '../data/mock-data';

const F = 'var(--font-system)';

export function Match() {
  const app = useApp();
  const nav = useNav();
  const routeMatch = useRouteState<MatchType>('match');
  const m = routeMatch || liveMatches[0];
  const [tab, setTab] = useState<'commentary' | 'scorecard'>('commentary');
  const [followed, setFollowed] = useState(false);

  const upNext = collUpcomingRaw.slice(0, 3);
  const featured = highlights.slice(0, 6);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-app)', paddingBottom: 40 }} className="ae-screen">
      <BackHeader title={m.league} />
      <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%', padding: 'clamp(16px,2.5vw,28px) clamp(16px,4vw,40px)', display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'flex-start' }}>
        {/* LEFT */}
        <div style={{ flex: '1 1 600px', minWidth: 'min(100%,600px)', display: 'flex', flexDirection: 'column', gap: 20 }}>
          <PlayerShell bg={m.thumb} live />

          {/* score card */}
          <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 16, padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}><span style={{ font: `700 11px/1 ${F}`, letterSpacing: '.1em', color: 'var(--text-tertiary)' }}>{m.league} · {m.venue}</span></div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
              <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 12 }}><span style={{ width: 48, height: 48, borderRadius: 12, background: 'var(--grad-brand)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', font: `800 15px/1 var(--font-display)` }}>{m.a}</span><div><div style={{ font: `700 15px/1.1 ${F}`, color: 'var(--text-primary)' }}>{m.an}</div><div className="ae-tnum" style={{ font: `800 26px/1 var(--font-display)`, color: 'var(--text-primary)', marginTop: 4 }}>{m.as}</div></div></div>
              <div style={{ font: `700 13px/1 ${F}`, color: 'var(--text-tertiary)' }}>vs</div>
              <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 12, justifyContent: 'flex-end', textAlign: 'right' }}><div><div style={{ font: `700 15px/1.1 ${F}`, color: 'var(--text-primary)' }}>{m.bn}</div><div className="ae-tnum" style={{ font: `800 26px/1 var(--font-display)`, color: 'var(--text-primary)', marginTop: 4 }}>{m.bs}</div></div><span style={{ width: 48, height: 48, borderRadius: 12, background: 'var(--sunken)', border: '1px solid var(--border)', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', font: `800 15px/1 var(--font-display)` }}>{m.b}</span></div>
            </div>
            <div className="ae-tnum" style={{ textAlign: 'center', font: `600 12px/1 ${F}`, color: 'var(--live)', marginTop: 14, paddingTop: 14, borderTop: '1px solid var(--border-subtle)' }}>{m.meta}</div>
          </div>

          {/* tabs */}
          <div>
            <div style={{ display: 'flex', gap: 6, borderBottom: '1px solid var(--border-subtle)', marginBottom: 16 }}>
              {(['commentary', 'scorecard'] as const).map((t) => (
                <button key={t} onClick={() => setTab(t)} style={{ border: 'none', background: 'none', cursor: 'pointer', font: `${tab === t ? 700 : 600} 14px/1 ${F}`, color: tab === t ? 'var(--accent)' : 'var(--text-secondary)', padding: '12px 14px', borderBottom: `2px solid ${tab === t ? 'var(--accent)' : 'transparent'}`, textTransform: 'capitalize' }}>{t}</button>
              ))}
            </div>
            {tab === 'commentary' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {commentary.map((c, i) => (
                  <div key={i} style={{ display: 'flex', gap: 14, alignItems: 'flex-start', padding: '12px 0', borderBottom: '1px solid var(--border-subtle)' }}>
                    <span className="ae-tnum" style={{ font: `700 12px/1 var(--font-display)`, color: 'var(--text-tertiary)', width: 34, flex: 'none', paddingTop: 3 }}>{c.ov}</span>
                    <span style={{ width: 30, height: 30, borderRadius: 8, background: c.runBg, color: c.runColor, display: 'flex', alignItems: 'center', justifyContent: 'center', font: `800 12px/1 var(--font-display)`, flex: 'none' }}>{c.run}</span>
                    <span style={{ font: `500 14px/1.5 ${F}`, color: 'var(--text-secondary)', textWrap: 'pretty' } as React.CSSProperties}>{c.txt}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 14, overflow: 'hidden' }}>
<<<<<<< HEAD
                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 46px 46px 60px', gap: 8, padding: '12px 16px', background: 'var(--sunken)', font: `700 10px/1 ${F}`, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--text-tertiary)' }}><span>Batter</span><span style={{ textAlign: 'right' }}>R</span><span style={{ textAlign: 'right' }}>B</span><span style={{ textAlign: 'right' }}>SR</span></div>
                {scorecard.map((p, i) => (
                  <div key={i} style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 46px 46px 60px', gap: 8, padding: '14px 16px', borderBottom: '1px solid var(--border-subtle)', alignItems: 'center' }}><div style={{ minWidth: 0 }}><div style={{ font: `700 14px/1.1 ${F}`, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.name}</div><div style={{ font: `500 11px/1 ${F}`, color: 'var(--text-tertiary)', marginTop: 4, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.how}</div></div><span className="ae-tnum" style={{ font: `800 15px/1 var(--font-display)`, color: 'var(--text-primary)', textAlign: 'right' }}>{p.r}</span><span className="ae-tnum" style={{ font: `500 13px/1 ${F}`, color: 'var(--text-secondary)', textAlign: 'right' }}>{p.b}</span><span className="ae-tnum" style={{ font: `500 13px/1 ${F}`, color: 'var(--text-secondary)', textAlign: 'right' }}>{p.sr}</span></div>
=======
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 46px 46px 60px', gap: 8, padding: '12px 16px', background: 'var(--sunken)', font: `700 10px/1 ${F}`, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--text-tertiary)' }}><span>Batter</span><span style={{ textAlign: 'right' }}>R</span><span style={{ textAlign: 'right' }}>B</span><span style={{ textAlign: 'right' }}>SR</span></div>
                {scorecard.map((p, i) => (
                  <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 46px 46px 60px', gap: 8, padding: '14px 16px', borderBottom: '1px solid var(--border-subtle)', alignItems: 'center' }}><div><div style={{ font: `700 14px/1.1 ${F}`, color: 'var(--text-primary)' }}>{p.name}</div><div style={{ font: `500 11px/1 ${F}`, color: 'var(--text-tertiary)', marginTop: 4 }}>{p.how}</div></div><span className="ae-tnum" style={{ font: `800 15px/1 var(--font-display)`, color: 'var(--text-primary)', textAlign: 'right' }}>{p.r}</span><span className="ae-tnum" style={{ font: `500 13px/1 ${F}`, color: 'var(--text-secondary)', textAlign: 'right' }}>{p.b}</span><span className="ae-tnum" style={{ font: `500 13px/1 ${F}`, color: 'var(--text-secondary)', textAlign: 'right' }}>{p.sr}</span></div>
>>>>>>> d60a72a979a6c5da0874e8b144479f4238e92233
                ))}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT */}
        <div style={{ flex: '1 1 300px', minWidth: 'min(100%,300px)', display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ display: 'flex', gap: 10 }}>
            <button onClick={() => setFollowed((v) => !v)} className="h-bright" style={{ flex: 1, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, border: 'none', cursor: 'pointer', font: `700 13px/1 ${F}`, color: '#fff', background: 'var(--grad-brand)', padding: 13, borderRadius: 11 }}><Icon name="bell" size={16} />{followed ? 'Reminder set' : 'Set reminder'}</button>
            <button onClick={() => shareNow(`${m.an} vs ${m.bn}`, app.showToast)} className="h-bg" style={{ width: 46, border: '1px solid var(--border)', background: 'var(--card)', cursor: 'pointer', borderRadius: 11, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="share-2" size={17} color="var(--text-secondary)" /></button>
          </div>

          <SidebarCard title="Also live now">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {liveMatches.map((rm, i) => (
                <div key={i} onClick={() => nav.match(rm)} className="h-bg" style={{ display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer', padding: 8, borderRadius: 10 }}>
                  <div style={{ width: 66, height: 40, borderRadius: 8, overflow: 'hidden', flex: 'none', background: '#0A0A0F', position: 'relative' }}><div style={{ width: '100%', height: '100%', opacity: 0.85, backgroundImage: bgOf(rm.thumb), backgroundSize: 'cover', backgroundPosition: 'center' }} /><span style={{ position: 'absolute', left: 4, top: 4, width: 6, height: 6, borderRadius: '50%', background: 'var(--live)' }} /></div>
                  <div style={{ flex: 1, minWidth: 0 }}><div style={{ font: `700 12px/1.2 ${F}`, color: 'var(--text-primary)' }}>{rm.a} vs {rm.b}</div><div className="ae-tnum" style={{ font: `500 11px/1.2 ${F}`, color: 'var(--text-tertiary)', marginTop: 4 }}>{rm.meta}</div></div>
                </div>
              ))}
            </div>
          </SidebarCard>

          <SidebarCard title="Coming up next" action="All" onAction={() => nav.collection('live')}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {upNext.map((u, i) => (
                <div key={i} onClick={() => nav.leaguesBrowse()} className="h-bg" style={{ display: 'flex', alignItems: 'center', gap: 11, cursor: 'pointer', padding: 8, borderRadius: 10 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 10, background: 'var(--sunken)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><span style={{ font: `600 8px/1 ${F}`, color: 'var(--text-tertiary)' }}>{u.day}</span><span className="ae-tnum" style={{ font: `800 13px/1 var(--font-display)`, color: 'var(--text-primary)', marginTop: 3 }}>{u.time.replace(' PM', '').replace(' AM', '')}</span></div>
                  <div style={{ flex: 1, minWidth: 0 }}><div style={{ font: `700 12px/1.2 ${F}`, color: 'var(--text-primary)', textWrap: 'pretty' } as React.CSSProperties}>{u.an} vs {u.bn}</div><div style={{ font: `500 10px/1.2 ${F}`, color: 'var(--text-tertiary)', marginTop: 4 }}>{u.meta}</div></div>
                  <Icon name="bell" size={15} color="var(--accent)" />
                </div>
              ))}
            </div>
          </SidebarCard>

          <SidebarCard title="Top performers">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {topPerformers.map((tp, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
                  <span style={{ width: 34, height: 34, borderRadius: 9, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', font: `800 12px/1 var(--font-display)`, flex: 'none', background: tp.bg }}>{tp.code}</span>
                  <div style={{ flex: 1, minWidth: 0 }}><div style={{ font: `700 13px/1.1 ${F}`, color: 'var(--text-primary)' }}>{tp.name}</div><div style={{ font: `500 11px/1 ${F}`, color: 'var(--text-tertiary)', marginTop: 3 }}>{tp.role}</div></div>
                  <span className="ae-tnum" style={{ font: `800 15px/1 var(--font-display)`, color: 'var(--text-primary)' }}>{tp.stat}</span>
                </div>
              ))}
            </div>
          </SidebarCard>

          <GoProCard heading="Watching in HD? Go Pro." body="Ad-free 4K streams, multi-cam angles and every league pass." cta="Upgrade to Pro" arrow />
        </div>
      </div>

      {/* below the fold */}
      <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%', padding: 'clamp(28px,4vw,44px) clamp(16px,4vw,40px)', display: 'flex', flexDirection: 'column', gap: 'clamp(30px,4vw,44px)' }}>
        <Rail title="Latest leagues" action="All leagues" onAction={() => nav.leaguesBrowse()}>
          {tournaments.map((t, i) => (
            <div key={i} className="h-card-soft" onClick={() => nav.league(t)} style={{ flex: '0 0 clamp(230px,60vw,270px)', borderRadius: 14, overflow: 'hidden', cursor: 'pointer', background: 'var(--card)', border: '1px solid var(--border)' }}>
              <div style={{ position: 'relative', aspectRatio: '16/9', background: '#0A0A0F' }}><div style={{ position: 'absolute', inset: 0, opacity: 0.85, backgroundImage: bgOf(t.img), backgroundSize: 'cover', backgroundPosition: 'center' }} /><div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(10,10,15,0.05),rgba(10,10,15,0.8))' }} /><span style={{ position: 'absolute', left: 12, bottom: 10, font: `800 9px/1 ${F}`, letterSpacing: '.1em', color: '#fff' }}>{t.sport}</span></div>
              <div style={{ padding: '14px 16px' }}><div style={{ font: `700 14px/1.25 ${F}`, color: 'var(--text-primary)', textWrap: 'pretty' } as React.CSSProperties}>{t.name}</div><div style={{ font: `500 11px/1 ${F}`, color: 'var(--text-tertiary)', marginTop: 6 }}>{t.dates}</div></div>
            </div>
          ))}
        </Rail>

        <div>
          <h2 style={{ font: `800 clamp(1.2rem,2vw,1.5rem)/1 var(--font-display)`, color: 'var(--text-primary)', margin: '0 0 16px', textTransform: 'uppercase', letterSpacing: '.02em' }}>Browse by sport</h2>
          <div className="ae-hscroll" style={{ display: 'flex', gap: 10, overflowX: 'auto', padding: '2px 2px 8px' }}>
            {homeSports.map((s) => (
              <div key={s.name} onClick={() => nav.leaguesBrowse(s.name)} className="h-accent-border" style={{ flex: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 9, cursor: 'pointer', width: 96, padding: '16px 8px', borderRadius: 14, background: 'var(--card)', border: '1px solid var(--border)' }}>
                <span style={{ width: 46, height: 46, borderRadius: 13, background: 'var(--accent-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={s.icon} size={22} color="var(--accent)" /></span>
                <span style={{ font: `700 12px/1.1 ${F}`, color: 'var(--text-primary)', textAlign: 'center' }}>{s.name}</span>
                <span className="ae-tnum" style={{ font: `500 10px/1 ${F}`, color: 'var(--text-tertiary)' }}>{leaguesAll.filter((l) => l.sport === s.name).length} leagues</span>
              </div>
            ))}
          </div>
        </div>

        <Rail title="Featured highlights" action="See all" onAction={() => nav.collection('highlights')}>
          {featured.map((h) => <MediaCard key={h.id} thumb={h.thumb} title={h.title} meta={h.meta} duration={h.duration} basis="clamp(220px,58vw,260px)" onClick={() => nav.video(h)} />)}
        </Rail>
      </div>
    </div>
  );
}

function SidebarCard({ title, action, onAction, children }: { title: string; action?: string; onAction?: () => void; children: React.ReactNode }) {
  return (
    <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 16, padding: 18 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
        <h3 style={{ font: `700 15px/1 ${F}`, color: 'var(--text-primary)', margin: 0 }}>{title}</h3>
        {action && <span className="h-underline" onClick={onAction} style={{ font: `700 12px/1 ${F}`, color: 'var(--accent)', cursor: 'pointer' }}>{action}</span>}
      </div>
      {children}
    </div>
  );
}
