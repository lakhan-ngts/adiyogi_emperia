import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BackHeader } from '../components/Header';
import { Icon } from '../components/Icon';
import { useApp } from '../state/AppContext';
import { useNav } from '../lib/nav';
import { leaguesAll, leagueSports, bgOf } from '../data/mock-data';

const F = 'var(--font-system)';

export function LeaguesBrowse() {
  const app = useApp();
  const nav = useNav();
  const [params] = useSearchParams();
  const initialSport = params.get('sport') || 'All';
  const [sport, setSport] = useState(initialSport);

  const chips = leagueSports.map((s) => ({ name: s, count: s === 'All' ? leaguesAll.length : leaguesAll.filter((l) => l.sport === s).length, sel: s === sport }));
  const filtered = sport === 'All' ? leaguesAll : leaguesAll.filter((l) => l.sport === sport);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-app)', paddingBottom: 60 }} className="ae-screen">
      <BackHeader title="Leagues & tournaments" backLabel="Home" />
      <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%', padding: 'clamp(20px,3vw,32px) clamp(16px,4vw,40px)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16, marginBottom: 20 }}>
          <div>
            <div style={{ font: `700 12px/1 ${F}`, letterSpacing: '.14em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: 8 }}>Worldwide sports · Season 2026</div>
            <h1 style={{ font: `800 clamp(1.7rem,3vw,2.4rem)/1.05 var(--font-display)`, letterSpacing: '.01em', color: 'var(--text-primary)', margin: 0, textTransform: 'uppercase' }}>All leagues &amp; tournaments</h1>
          </div>
          <div onClick={() => app.setSearchOpen(true)} className="h-strong" style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 999, padding: '0 14px', height: 40, width: 'min(100%,260px)', cursor: 'pointer' }}><Icon name="search" size={16} color="var(--text-tertiary)" /><span style={{ font: `500 13px/1 ${F}`, color: 'var(--text-tertiary)' }}>Search leagues…</span></div>
        </div>

        <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 24 }}>
          <div className="ae-hscroll" style={{ display: 'flex', gap: 8, overflowX: 'auto', flex: 1, minWidth: 0, padding: '2px 0' }}>
            {chips.map((c) =>
              c.sel ? (
                <button key={c.name} onClick={() => setSport(c.name)} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, cursor: 'pointer', height: 36, padding: '0 15px', borderRadius: 999, background: 'var(--accent-soft)', border: '1.5px solid var(--accent)', color: 'var(--accent)', font: `700 13px/1 ${F}`, flex: 'none', whiteSpace: 'nowrap' }}>{c.name}<span className="ae-tnum" style={{ font: `700 10px/1 ${F}`, background: 'var(--accent)', color: '#fff', padding: '3px 6px', borderRadius: 999 }}>{c.count}</span></button>
              ) : (
                <button key={c.name} onClick={() => setSport(c.name)} className="h-strong" style={{ display: 'inline-flex', alignItems: 'center', gap: 7, cursor: 'pointer', height: 36, padding: '0 15px', borderRadius: 999, background: 'var(--card)', border: '1.5px solid var(--border)', color: 'var(--text-secondary)', font: `600 13px/1 ${F}`, flex: 'none', whiteSpace: 'nowrap' }}>{c.name}<span className="ae-tnum" style={{ font: `700 10px/1 ${F}`, background: 'var(--sunken)', color: 'var(--text-tertiary)', padding: '3px 6px', borderRadius: 999 }}>{c.count}</span></button>
              ),
            )}
          </div>
          <button onClick={() => app.setSportPickerOpen(true)} className="h-bright" style={{ flex: 'none', display: 'inline-flex', alignItems: 'center', gap: 7, height: 38, padding: '0 16px', borderRadius: 999, background: 'var(--text-primary)', color: 'var(--bg-app)', font: `700 13px/1 ${F}`, cursor: 'pointer', whiteSpace: 'nowrap' }}><Icon name="sliders-horizontal" size={15} />Filter</button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(270px,1fr))', gap: 16 }}>
          {filtered.map((L) => (
            <div key={L.code} onClick={() => nav.league(L)} className="h-card" style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 16, overflow: 'hidden', cursor: 'pointer' }}>
              <div style={{ position: 'relative', aspectRatio: '16/9', background: '#0A0A0F' }}>
                <div style={{ position: 'absolute', inset: 0, backgroundImage: bgOf(L.img), backgroundSize: 'cover', backgroundPosition: 'center top' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(10,10,15,0) 55%,rgba(10,10,15,0.55) 100%)' }} />
                {L.live && <span style={{ position: 'absolute', left: 10, top: 10, display: 'inline-flex', alignItems: 'center', gap: 4, height: 20, padding: '0 8px', borderRadius: 999, background: 'var(--live)', color: '#fff', font: `800 9px/1 ${F}`, letterSpacing: '.12em' }}><span style={{ width: 5, height: 5, borderRadius: '50%', background: '#fff', animation: 'ae-pulse 1.1s ease-in-out infinite' }} />LIVE</span>}
                <span style={{ position: 'absolute', left: 10, bottom: 10, font: `700 10px/1 ${F}`, letterSpacing: '.1em', color: '#fff', background: 'rgba(10,10,15,0.65)', backdropFilter: 'blur(6px)', padding: '5px 9px', borderRadius: 999, textTransform: 'uppercase' }}>{L.sport}</span>
              </div>
              <div style={{ padding: '14px 16px 16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ width: 34, height: 34, borderRadius: 9, background: L.c, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', font: `800 10px/1 var(--font-display)`, flex: 'none' }}>{L.code}</span>
                  <div style={{ minWidth: 0, flex: 1 }}><div style={{ font: `700 14px/1.25 ${F}`, color: 'var(--text-primary)' }}>{L.name}</div></div>
                  <Icon name="chevron-right" size={17} color="var(--text-tertiary)" />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--border-subtle)' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, font: `500 11px/1 ${F}`, color: 'var(--text-secondary)' }}><Icon name="calendar" size={13} color="var(--text-tertiary)" />{L.dates}</span>
                  <span className="ae-tnum" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, font: `500 11px/1 ${F}`, color: 'var(--text-secondary)' }}><Icon name="users" size={13} color="var(--text-tertiary)" />{L.teams} teams</span>
                  <span className="ae-tnum" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, font: `500 11px/1 ${F}`, color: 'var(--text-secondary)' }}><Icon name="circle-play" size={13} color="var(--text-tertiary)" />{L.matches} matches</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
