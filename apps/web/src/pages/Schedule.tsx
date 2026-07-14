import { BackHeader } from '../components/Header';
import { Icon } from '../components/Icon';
import { useNav } from '../lib/nav';
import { scheduleGroups } from '../data/mock-data';

const F = 'var(--font-system)';

export function Schedule() {
  const nav = useNav();
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-app)', paddingBottom: 60 }} className="ae-screen">
      <BackHeader title="Schedule" maxWidth={1120} />
      <div style={{ maxWidth: 1120, margin: '0 auto', width: '100%', padding: 'clamp(20px,3vw,34px) clamp(16px,4vw,40px)' }}>
        <div style={{ marginBottom: 26 }}>
          <div style={{ font: `700 11px/1 ${F}`, letterSpacing: '.14em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: 10 }}>What's coming up</div>
          <h1 style={{ font: `800 clamp(1.7rem,3vw,2.4rem)/1.05 var(--font-display)`, letterSpacing: '.01em', color: 'var(--text-primary)', margin: 0, textTransform: 'uppercase' }}>Match schedule</h1>
          <p style={{ font: `500 14px/1.55 ${F}`, color: 'var(--text-secondary)', margin: '12px 0 0', maxWidth: '52ch' }}>Every upcoming league and tournament across all sports — set a reminder or jump into anything live right now.</p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 30 }}>
          {scheduleGroups.map((grp) => (
            <div key={grp.sport}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginBottom: 14 }}>
                <span style={{ width: 38, height: 38, borderRadius: 11, background: 'var(--sunken)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><Icon name={grp.icon} size={19} color="var(--accent)" /></span>
                <h2 style={{ font: `800 17px/1 var(--font-display)`, color: 'var(--text-primary)', margin: 0, textTransform: 'uppercase', letterSpacing: '.02em' }}>{grp.sport}</h2>
                <span style={{ font: `600 12px/1 ${F}`, color: 'var(--text-tertiary)' }}>{grp.countLabel}</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(320px,1fr))', gap: 12 }}>
                {grp.items.map((L) => (
                  <div key={L.code} onClick={() => nav.league(L)} className="h-card-soft" style={{ display: 'flex', alignItems: 'center', gap: 13, background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 14, padding: 14, cursor: 'pointer' }}>
                    <span style={{ width: 46, height: 46, borderRadius: 12, background: L.c, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', font: `800 12px/1 var(--font-display)`, flex: 'none' }}>{L.code}</span>
                    <div style={{ flex: 1, minWidth: 0 }}><div style={{ font: `700 14px/1.25 ${F}`, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{L.name}</div><div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 6 }}><Icon name="calendar" size={12} color="var(--text-tertiary)" /><span style={{ font: `500 11px/1 ${F}`, color: 'var(--text-secondary)' }}>{L.dates}</span></div></div>
                    {L.live ? (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, height: 24, padding: '0 9px', borderRadius: 999, background: 'var(--live)', color: '#fff', font: `800 9px/1 ${F}`, letterSpacing: '.1em', flex: 'none' }}><span style={{ width: 5, height: 5, borderRadius: '50%', background: '#fff', animation: 'ae-pulse 1.1s ease-in-out infinite' }} />LIVE</span>
                    ) : (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, font: `700 11px/1 ${F}`, color: 'var(--text-tertiary)', flex: 'none' }}>Upcoming<Icon name="chevron-right" size={15} /></span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
