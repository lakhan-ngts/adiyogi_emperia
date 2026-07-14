import { useState } from 'react';
import { BackHeader } from '../components/Header';
import { Icon } from '../components/Icon';
import { ChipRow } from '../components/ui';
import { useNav } from '../lib/nav';
import { historyRaw, collLiveRaw, collUpcomingRaw, highlights, liveMatches, bgOf } from '../data/mock-data';

const F = 'var(--font-system)';

const TITLES = { history: 'Watch history', live: 'Live & upcoming', highlights: 'Highlights & reels' };
const SUBS = {
  history: 'Everything you’ve watched recently — pick up where you left off.',
  live: 'Every match on now and coming up next across all sports.',
  highlights: 'Official short clips and full-match highlights.',
};

export function Collection({ kind }: { kind: 'history' | 'live' | 'highlights' }) {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-app)', paddingBottom: 60 }} className="ae-screen">
      <BackHeader title={TITLES[kind]} maxWidth={1120} />
      <div style={{ maxWidth: 1120, margin: '0 auto', width: '100%', padding: 'clamp(20px,3vw,34px) clamp(16px,4vw,40px)' }}>
        <div style={{ marginBottom: 24 }}>
          <h1 style={{ font: `800 clamp(1.7rem,3vw,2.4rem)/1.05 var(--font-display)`, letterSpacing: '.01em', color: 'var(--text-primary)', margin: 0, textTransform: 'uppercase' }}>{TITLES[kind]}</h1>
          <p style={{ font: `500 14px/1.55 ${F}`, color: 'var(--text-secondary)', margin: '12px 0 0', maxWidth: '54ch' }}>{SUBS[kind]}</p>
        </div>
        {kind === 'history' && <HistoryView />}
        {kind === 'live' && <LiveView />}
        {kind === 'highlights' && <HighlightsView />}
      </div>
    </div>
  );
}

/* ---- HISTORY ---- */
const HIST_CAP = 4;
const histGroups = [
  { key: 'today', label: 'Today', items: historyRaw.filter((h) => h.group === 'Today') },
  { key: 'yesterday', label: 'Yesterday', items: historyRaw.filter((h) => h.group === 'Yesterday') },
  { key: 'earlier', label: 'Earlier this week', items: historyRaw.filter((h) => h.group === 'Earlier') },
];

function HistoryView() {
  const nav = useNav();
  const [filter, setFilter] = useState('all');
  const chips = [{ key: 'all', label: 'All' }, ...histGroups.map((g) => ({ key: g.key, label: g.label }))].map((c) => ({ ...c, active: filter === c.key, onPick: () => setFilter(c.key) }));
  const sections = (filter === 'all' ? histGroups : histGroups.filter((g) => g.key === filter)).map((g) => {
    const showAll = filter !== 'all';
    return { ...g, shown: showAll ? g.items : g.items.slice(0, HIST_CAP), hasMore: !showAll && g.items.length > HIST_CAP };
  });

  const openItem = (h: (typeof historyRaw)[number]) => (h.live ? nav.match(liveMatches[0]) : nav.video({ title: h.title, meta: h.meta, thumb: h.thumb, duration: h.duration }));

  return (
    <>
      <ChipRow chips={chips} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
        {sections.map((sec) => (
          <div key={sec.key}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 14 }}>
              <div style={{ font: `700 11px/1 ${F}`, letterSpacing: '.1em', color: 'var(--text-tertiary)', textTransform: 'uppercase' }}>{sec.label}</div>
              {sec.hasMore && <div onClick={() => setFilter(sec.key)} className="h-underline" style={{ display: 'inline-flex', alignItems: 'center', gap: 5, cursor: 'pointer', font: `700 12px/1 ${F}`, color: 'var(--accent)' }}><span>View all {sec.items.length}</span><Icon name="arrow-right" size={14} /></div>}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(230px,1fr))', gap: 14 }}>
              {sec.shown.map((c, i) => (
                <div key={i} onClick={() => openItem(c)} className="h-op" style={{ cursor: 'pointer' }}>
                  <div style={{ position: 'relative', borderRadius: 12, overflow: 'hidden', aspectRatio: '16/9', background: '#0A0A0F' }}>
                    <div style={{ position: 'absolute', inset: 0, opacity: 0.8, backgroundImage: bgOf(c.thumb), backgroundSize: 'cover', backgroundPosition: 'center' }} />
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(10,10,15,0) 45%,rgba(10,10,15,0.75) 100%)' }} />
                    <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', width: 42, height: 42, borderRadius: '50%', background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(6px)', border: '1px solid rgba(255,255,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="play" size={19} color="#fff" /></div>
                    {c.live && <span style={{ position: 'absolute', left: 8, top: 8, display: 'inline-flex', alignItems: 'center', gap: 4, height: 20, padding: '0 7px', borderRadius: 999, background: 'var(--live)', color: '#fff', font: `800 9px/1 ${F}`, letterSpacing: '.12em' }}><span style={{ width: 5, height: 5, borderRadius: '50%', background: '#fff', animation: 'ae-pulse 1.1s ease-in-out infinite' }} />LIVE</span>}
                    {c.done && <span style={{ position: 'absolute', left: 8, top: 8, display: 'inline-flex', alignItems: 'center', gap: 4, height: 20, padding: '0 8px', borderRadius: 999, background: 'rgba(10,10,15,0.72)', color: '#fff', font: `700 9px/1 ${F}`, letterSpacing: '.06em' }}><Icon name="check" size={11} />Watched</span>}
                    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 4, background: 'rgba(255,255,255,0.25)' }}><div style={{ height: '100%', width: c.prog + '%', background: 'var(--accent)' }} /></div>
                  </div>
                  <div style={{ font: `600 13px/1.35 ${F}`, color: 'var(--text-primary)', margin: '10px 0 3px', textWrap: 'pretty' } as React.CSSProperties}>{c.title}</div>
                  <div style={{ font: `500 11px/1 ${F}`, color: 'var(--text-tertiary)' }}>{c.meta}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

/* ---- LIVE & UPCOMING ---- */
function LiveView() {
  const nav = useNav();
  const [filter, setFilter] = useState('All');
  const sports = ['All', ...Array.from(new Set([...collLiveRaw, ...collUpcomingRaw].map((m) => m.sport)))];
  const chips = sports.map((s) => ({ key: s, label: s, active: filter === s, onPick: () => setFilter(s) }));
  const live = filter === 'All' ? collLiveRaw : collLiveRaw.filter((m) => m.sport === filter);
  const upcoming = filter === 'All' ? collUpcomingRaw : collUpcomingRaw.filter((m) => m.sport === filter);

  return (
    <>
      <ChipRow chips={chips} />
      {live.length > 0 && (
        <>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}><span style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--live)', animation: 'ae-pulse 1.1s ease-in-out infinite' }} /><span style={{ font: `700 11px/1 ${F}`, letterSpacing: '.1em', color: 'var(--live)', textTransform: 'uppercase' }}>Live now</span></div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(320px,1fr))', gap: 16, marginBottom: 32 }}>
            {live.map((m, i) => (
              <div key={i} onClick={() => nav.match({ ...m, venue: m.venue || '', thumb: m.thumb })} className="h-lift" style={{ position: 'relative', borderRadius: 16, overflow: 'hidden', cursor: 'pointer', aspectRatio: '16/10', background: '#0A0A0F' }}>
                <div style={{ position: 'absolute', inset: 0, backgroundImage: bgOf(m.thumb), backgroundSize: 'cover', backgroundPosition: 'center' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(10,10,15,0.15) 0%,rgba(10,10,15,0.35) 45%,rgba(10,10,15,0.9) 100%)' }} />
                <div style={{ position: 'absolute', top: 14, left: 14, right: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, height: 24, padding: '0 10px', borderRadius: 999, background: 'var(--live)', color: '#fff', font: `800 10px/1 ${F}`, letterSpacing: '.1em' }}><span style={{ width: 5, height: 5, borderRadius: '50%', background: '#fff', animation: 'ae-pulse 1.1s ease-in-out infinite' }} />LIVE</span>
                  <span style={{ font: `700 10px/1 ${F}`, letterSpacing: '.08em', color: 'rgba(255,255,255,0.85)', background: 'rgba(10,10,15,0.4)', backdropFilter: 'blur(6px)', padding: '6px 9px', borderRadius: 7 }}>{m.sport}</span>
                </div>
                <div style={{ position: 'absolute', left: 16, right: 16, bottom: 14 }}>
                  <div style={{ font: `700 10px/1 ${F}`, letterSpacing: '.1em', color: 'rgba(255,255,255,0.7)', marginBottom: 9 }}>{m.league}</div>
                  <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12 }}>
                    <div style={{ minWidth: 0 }}><div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 5 }}><span style={{ font: `800 15px/1 var(--font-display)`, color: '#fff' }}>{m.a}</span><span className="ae-tnum" style={{ font: `800 18px/1 var(--font-display)`, color: '#fff' }}>{m.as}</span></div><div style={{ display: 'flex', alignItems: 'center', gap: 9 }}><span style={{ font: `800 15px/1 var(--font-display)`, color: '#fff' }}>{m.b}</span><span className="ae-tnum" style={{ font: `800 18px/1 var(--font-display)`, color: '#fff' }}>{m.bs}</span></div></div>
                    <div style={{ textAlign: 'right', flex: 'none' }}><div className="ae-tnum" style={{ font: `600 11px/1.3 ${F}`, color: 'rgba(255,255,255,0.85)', marginBottom: 8 }}>{m.meta}</div><span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, height: 32, padding: '0 14px', borderRadius: 9, background: '#fff', color: '#0A0A0F', font: `700 12px/1 ${F}` }}><Icon name="play" size={13} />Watch</span></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
      {upcoming.length > 0 && (
        <>
          <div style={{ font: `700 11px/1 ${F}`, letterSpacing: '.1em', color: 'var(--text-tertiary)', textTransform: 'uppercase', marginBottom: 14 }}>Coming up next</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(320px,1fr))', gap: 16 }}>
            {upcoming.map((u, i) => (
              <div key={i} onClick={() => nav.leaguesBrowse()} className="h-card-soft" style={{ display: 'flex', gap: 14, background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 16, padding: 12, cursor: 'pointer' }}>
                <div style={{ position: 'relative', width: 104, flex: 'none', borderRadius: 11, overflow: 'hidden', background: '#0A0A0F' }}><div style={{ position: 'absolute', inset: 0, backgroundImage: bgOf(u.thumb), backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.9 }} /><div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(10,10,15,0.1),rgba(10,10,15,0.65))' }} /><span style={{ position: 'absolute', left: 7, top: 7, font: `800 9px/1 ${F}`, letterSpacing: '.08em', color: '#fff', background: 'rgba(10,10,15,0.55)', backdropFilter: 'blur(6px)', padding: '5px 7px', borderRadius: 6 }}>{u.day}</span></div>
                <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '4px 4px 4px 0' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 7 }}><span style={{ font: `700 9px/1 ${F}`, letterSpacing: '.08em', color: 'var(--accent)', textTransform: 'uppercase' }}>{u.sport}</span><span style={{ width: 3, height: 3, borderRadius: '50%', background: 'var(--border-strong)' }} /><span style={{ font: `600 10px/1 ${F}`, color: 'var(--text-tertiary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{u.league}</span></div>
                  <div style={{ font: `700 15px/1.2 ${F}`, color: 'var(--text-primary)', textWrap: 'pretty' } as React.CSSProperties}>{u.an}{u.b && <> <span style={{ color: 'var(--text-tertiary)', fontWeight: 600 }}>vs</span> {u.bn}</>}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginTop: 8 }}><Icon name="clock" size={13} color="var(--text-tertiary)" /><span className="ae-tnum" style={{ font: `700 12px/1 ${F}`, color: 'var(--text-secondary)' }}>{u.time}</span><span style={{ font: `500 11px/1 ${F}`, color: 'var(--text-tertiary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>· {u.meta}</span></div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </>
  );
}

/* ---- HIGHLIGHTS ---- */
function HighlightsView() {
  const nav = useNav();
  const [filter, setFilter] = useState('All');
  const sports = ['All', ...Array.from(new Set(highlights.map((h) => h.sport)))];
  const chips = sports.map((s) => ({ key: s, label: s, count: s === 'All' ? highlights.length : highlights.filter((h) => h.sport === s).length, active: filter === s, onPick: () => setFilter(s) }));
  const filtered = filter === 'All' ? highlights : highlights.filter((h) => h.sport === filter);

  return (
    <>
      <ChipRow chips={chips} showCount />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))', gap: 14 }}>
        {filtered.map((h) => (
          <div key={h.id} onClick={() => nav.video(h)} className="h-op" style={{ cursor: 'pointer' }}>
            <div style={{ position: 'relative', borderRadius: 12, overflow: 'hidden', aspectRatio: '16/9', background: '#0A0A0F' }}>
              <div style={{ position: 'absolute', inset: 0, opacity: 0.85, backgroundImage: bgOf(h.thumb), backgroundSize: 'cover', backgroundPosition: 'center' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(10,10,15,0) 40%,rgba(10,10,15,0.7) 100%)' }} />
              <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', width: 44, height: 44, borderRadius: '50%', background: 'rgba(255,255,255,0.16)', backdropFilter: 'blur(6px)', border: '1px solid rgba(255,255,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="play" size={20} color="#fff" /></div>
              <span className="ae-tnum" style={{ position: 'absolute', right: 8, bottom: 8, font: `700 10px/1 ${F}`, color: '#fff', background: 'rgba(10,10,15,0.75)', padding: '4px 7px', borderRadius: 6 }}>{h.duration}</span>
              {h.premium && <span style={{ position: 'absolute', left: 8, top: 8, display: 'inline-flex', alignItems: 'center', gap: 4, font: `800 9px/1 ${F}`, letterSpacing: '.1em', color: '#1A1206', background: 'var(--grad-premium)', padding: '5px 8px', borderRadius: 6 }}><Icon name="crown" size={11} />PRO</span>}
            </div>
            <div style={{ font: `600 13px/1.35 ${F}`, color: 'var(--text-primary)', margin: '10px 0 3px', textWrap: 'pretty' } as React.CSSProperties}>{h.title}</div>
            <div className="ae-tnum" style={{ font: `500 11px/1 ${F}`, color: 'var(--text-tertiary)' }}>{h.meta}</div>
          </div>
        ))}
      </div>
    </>
  );
}
