import { Icon } from './Icon';
import type { Plan } from '../data/mock-data';

const F = 'var(--font-system)';

/** Plan card (featured dark variant + plain light variant). Shared by Plans and
 *  the subscription "change plan" step so both render identically. */
export function PlanCard({ p, onChoose }: { p: Plan; onChoose: () => void }) {
  if (p.featured) {
    return (
      <div className="ae-plan-featured" style={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column', background: '#100C1A', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 22, padding: '30px 26px 26px', overflow: 'hidden', boxShadow: '0 24px 60px rgba(255,107,26,0.18)' }}>
        <div style={{ position: 'absolute', left: '50%', top: -30, width: 340, height: 300, borderRadius: '50%', background: 'radial-gradient(circle,rgba(255,107,26,0.55),rgba(255,107,26,0) 62%)', filter: 'blur(8px)', pointerEvents: 'none', animation: 'ae-glow 5s ease-in-out infinite' }} />
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <span style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--grad-brand)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 20px rgba(255,107,26,0.4)' }}><Icon name={p.icon} size={22} color="#fff" /></span>
          <span style={{ font: `800 9px/1 ${F}`, letterSpacing: '.14em', color: '#1A1206', background: 'var(--grad-premium)', padding: '7px 11px', borderRadius: 999 }}>{p.badge}</span>
        </div>
        <div style={{ position: 'relative', font: `700 13px/1 ${F}`, color: 'rgba(255,255,255,0.72)', textTransform: 'uppercase', letterSpacing: '.08em' }}>{p.label}</div>
        <div style={{ position: 'relative', font: `500 12px/1 ${F}`, color: 'var(--ae-orange-300)', marginTop: 6 }}>{p.tagline}</div>
        <div style={{ position: 'relative', display: 'flex', alignItems: 'baseline', gap: 7, margin: '16px 0 4px' }}><span style={{ font: `800 clamp(44px,6vw,54px)/0.85 var(--font-display)`, color: '#fff' }}>{p.price}</span><span style={{ font: `600 15px/1 ${F}`, color: 'rgba(255,255,255,0.6)' }}>{p.period}</span></div>
        <div style={{ position: 'relative', font: `500 12.5px/1.3 ${F}`, color: 'rgba(255,255,255,0.6)' }}>{p.priceSub}</div>
        <div style={{ position: 'relative', height: 1, background: 'rgba(255,255,255,0.12)', margin: '22px 0' }} />
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 13, flex: 1, marginBottom: 24 }}>
          {p.features.map((f) => (
            <div key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: 11 }}><span style={{ width: 20, height: 20, borderRadius: 6, background: 'var(--accent-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none', marginTop: 1 }}><Icon name="check" size={13} color="var(--ae-orange-300)" /></span><span style={{ font: `500 14px/1.4 ${F}`, color: 'rgba(255,255,255,0.9)' }}>{f}</span></div>
          ))}
        </div>
        <button onClick={onChoose} className="h-bright7" style={{ position: 'relative', width: '100%', border: 'none', cursor: 'pointer', font: `700 15px/1 ${F}`, color: '#fff', background: 'var(--grad-brand)', padding: 16, borderRadius: 13, boxShadow: '0 10px 24px rgba(255,107,26,.4)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>{p.cta}<Icon name="arrow-right" size={16} /></button>
      </div>
    );
  }
  return (
    <div className="ae-plan-plain" style={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column', background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 22, padding: '30px 26px 26px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
        <span style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--sunken)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={p.icon} size={22} color="var(--text-secondary)" /></span>
        {p.save && <span style={{ font: `800 9px/1 ${F}`, letterSpacing: '.1em', color: 'var(--success)', background: 'rgba(22,163,74,0.12)', padding: '7px 10px', borderRadius: 999 }}>{p.save}</span>}
      </div>
      <div style={{ font: `700 13px/1 ${F}`, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '.08em' }}>{p.label}</div>
      <div style={{ font: `500 12px/1 ${F}`, color: 'var(--accent)', marginTop: 6 }}>{p.tagline}</div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 7, margin: '16px 0 4px' }}><span style={{ font: `800 clamp(44px,6vw,54px)/0.85 var(--font-display)`, color: 'var(--text-primary)' }}>{p.price}</span><span style={{ font: `600 15px/1 ${F}`, color: 'var(--text-tertiary)' }}>{p.period}</span></div>
      <div style={{ font: `500 12.5px/1.3 ${F}`, color: 'var(--text-tertiary)' }}>{p.priceSub}</div>
      <div style={{ height: 1, background: 'var(--border-subtle)', margin: '22px 0' }} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 13, flex: 1, marginBottom: 24 }}>
        {p.features.map((f) => (
          <div key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: 11 }}><span style={{ width: 20, height: 20, borderRadius: 6, background: 'var(--sunken)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none', marginTop: 1 }}><Icon name="check" size={13} color="var(--success)" /></span><span style={{ font: `500 14px/1.4 ${F}`, color: 'var(--text-secondary)' }}>{f}</span></div>
        ))}
      </div>
      <button onClick={onChoose} className="h-bg" style={{ width: '100%', cursor: 'pointer', font: `700 15px/1 ${F}`, color: 'var(--text-primary)', background: 'var(--card)', border: '1.5px solid var(--border-strong)', padding: 16, borderRadius: 13, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>{p.cta}</button>
    </div>
  );
}
