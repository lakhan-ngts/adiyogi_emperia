import { Icon } from './Icon';
import { useNav } from '../lib/nav';

const F = 'var(--font-system)';

/** Dark "Go Pro" upsell card reused in the Match / Video / Story sidebars. */
export function GoProCard({ heading = 'Watch it all in Full HD', body = 'Ad-free 4K streams, multi-cam angles and every league pass — from just ₹83/mo.', cta = 'Go Pro', arrow }: { heading?: string; body?: string; cta?: string; arrow?: boolean }) {
  const nav = useNav();
  return (
    <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 16, background: '#100C1A', border: '1px solid rgba(255,255,255,0.1)', padding: 22 }}>
      <div style={{ position: 'absolute', left: '50%', top: -40, width: 220, height: 200, borderRadius: '50%', background: 'radial-gradient(circle,rgba(255,107,26,0.5),rgba(255,107,26,0) 62%)', filter: 'blur(8px)', pointerEvents: 'none' }} />
      <div style={{ position: 'relative' }}><span style={{ width: 40, height: 40, borderRadius: 11, background: 'var(--grad-brand)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 18px rgba(255,107,26,.4)' }}><Icon name="crown" size={20} color="#fff" /></span></div>
      <div style={{ position: 'relative', font: `800 17px/1.2 ${F}`, color: '#fff', margin: '14px 0 6px' }}>{heading}</div>
      <div style={{ position: 'relative', font: `500 13px/1.5 ${F}`, color: 'rgba(255,255,255,0.7)', marginBottom: 16 }}>{body}</div>
      <button onClick={nav.plans} className="h-bright7" style={{ position: 'relative', width: '100%', border: 'none', cursor: 'pointer', font: `700 14px/1 ${F}`, color: '#fff', background: 'var(--grad-brand)', padding: 13, borderRadius: 11, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, boxShadow: '0 8px 18px rgba(255,107,26,.34)' }}>{cta}{arrow && <Icon name="arrow-right" size={15} />}</button>
    </div>
  );
}
