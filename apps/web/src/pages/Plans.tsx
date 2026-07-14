import { BackHeader } from '../components/Header';
import { Icon } from '../components/Icon';
import { PlanCard } from '../components/PlanCard';
import { useGo } from '../lib/nav';
import { useNav } from '../lib/nav';
import { plans, planNums, passes, passNums } from '../data/mock-data';

const F = 'var(--font-system)';

export function Plans() {
  const go = useGo();
  const nav = useNav();

  const choosePlan = (id: string) => {
    if (id === 'free') go('/subscribe/choose', { selPlanId: 'free' });
    else {
      const p = plans.find((x) => x.id === id)!;
      go('/subscribe/checkout', { selPlan: { label: p.label, price: p.price, period: p.period, priceNum: planNums[id] } });
    }
  };
  const buyPass = (id: string) => {
    const ps = passes.find((x) => x.id === id)!;
    go('/subscribe/checkout', { selPlan: { label: ps.label, price: ps.price, period: ps.unit, priceNum: passNums[id] } });
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-app)', paddingBottom: 60 }} className="ae-screen">
      <BackHeader title="Plans & passes" maxWidth={1120} backLabel="Home" />
      <div style={{ maxWidth: 1120, margin: '0 auto', width: '100%', padding: 'clamp(20px,3vw,32px) clamp(16px,4vw,40px)' }}>
        {/* current plan banner */}
        <div style={{ position: 'relative', borderRadius: 22, overflow: 'hidden', background: '#100C1A', padding: 'clamp(22px,3vw,30px)', color: '#fff', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 20, justifyContent: 'space-between', marginBottom: 'clamp(30px,4vw,44px)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <div style={{ position: 'absolute', top: '-45%', right: '-8%', width: 520, height: 520, borderRadius: '50%', background: 'radial-gradient(circle,rgba(255,107,26,0.5),rgba(255,107,26,0) 62%)', filter: 'blur(18px)', pointerEvents: 'none' }} />
          <div style={{ position: 'relative' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, font: `800 10px/1 ${F}`, letterSpacing: '.14em', background: 'var(--grad-premium)', color: '#1A1206', padding: '7px 11px', borderRadius: 999 }}><Icon name="crown" size={12} />PRO ANNUAL</div>
            <div style={{ font: `800 clamp(20px,2.4vw,26px)/1.1 ${F}`, margin: '14px 0 6px' }}>You're on the best plan 🎉</div>
            <div style={{ font: `500 13.5px/1.4 ${F}`, color: 'rgba(255,255,255,0.72)' }}>Renews 22 Mar 2027 · ₹999 / yr · every league included</div>
          </div>
          <button onClick={() => nav.sub('manage')} className="h-bright-dark" style={{ position: 'relative', border: 'none', cursor: 'pointer', font: `700 13px/1 ${F}`, color: '#100C1A', background: '#fff', padding: '14px 22px', borderRadius: 12, display: 'inline-flex', alignItems: 'center', gap: 8 }}>Manage subscription<Icon name="arrow-right" size={15} /></button>
        </div>

        <div style={{ textAlign: 'center', maxWidth: 580, margin: '0 auto clamp(26px,3vw,38px)' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, font: `700 11px/1 ${F}`, letterSpacing: '.12em', color: 'var(--accent)', textTransform: 'uppercase', background: 'var(--accent-soft)', padding: '8px 14px', borderRadius: 999 }}><Icon name="sparkles" size={13} />Choose your plan</div>
          <h1 style={{ font: `800 clamp(2rem,4vw,3rem)/1.02 var(--font-display)`, letterSpacing: '.01em', color: 'var(--text-primary)', margin: '16px 0 0', textTransform: 'uppercase' }}>Watch it all, your way</h1>
          <p style={{ font: `500 15px/1.55 ${F}`, color: 'var(--text-secondary)', margin: '12px 0 0' }}>Upgrade for Full HD and ad-free reels. Cancel anytime.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(270px,1fr))', gap: 'clamp(16px,2vw,22px)', alignItems: 'stretch' }}>
          {plans.map((p) => <PlanCard key={p.id} p={p} onChoose={() => choosePlan(p.id)} />)}
        </div>

        <div style={{ textAlign: 'center', maxWidth: 580, margin: 'clamp(44px,5vw,60px) auto clamp(26px,3vw,34px)' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, font: `700 11px/1 ${F}`, letterSpacing: '.12em', color: 'var(--stat)', textTransform: 'uppercase', background: 'rgba(0,168,204,0.1)', padding: '8px 14px', borderRadius: 999 }}><Icon name="ticket" size={13} />No subscription</div>
          <h2 style={{ font: `800 clamp(1.6rem,3vw,2.3rem)/1.03 var(--font-display)`, letterSpacing: '.01em', color: 'var(--text-primary)', margin: '16px 0 0', textTransform: 'uppercase' }}>Or just buy a pass</h2>
          <p style={{ font: `500 14px/1.55 ${F}`, color: 'var(--text-secondary)', margin: '11px 0 0' }}>One-time purchase, watch instantly — no auto-renewal, no strings.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(230px,1fr))', gap: 'clamp(14px,2vw,18px)', alignItems: 'stretch' }}>
          {passes.map((ps) => (
            <div key={ps.id} className="h-lift5" style={{ position: 'relative', height: '100%', background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 18, padding: '22px 20px', display: 'flex', flexDirection: 'column', gap: 11, overflow: 'hidden' }}>
              {ps.chip && (<><div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'var(--grad-brand)' }} /><span style={{ position: 'absolute', top: 15, right: 15, font: `800 8px/1 ${F}`, letterSpacing: '.1em', color: '#1A1206', background: 'var(--grad-premium)', padding: '6px 8px', borderRadius: 6 }}>{ps.chip}</span></>)}
              <div style={{ width: 46, height: 46, borderRadius: 13, background: 'var(--accent-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={ps.icon} size={23} color="var(--accent)" /></div>
              <div style={{ font: `700 16px/1.2 ${F}`, color: 'var(--text-primary)' }}>{ps.label}</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 5 }}><span style={{ font: `800 30px/0.9 var(--font-display)`, color: 'var(--text-primary)' }}>{ps.price}</span><span style={{ font: `600 12px/1 ${F}`, color: 'var(--text-tertiary)' }}>{ps.unit}</span></div>
              <p style={{ font: `500 13px/1.45 ${F}`, color: 'var(--text-secondary)', margin: 0, flex: 1, textWrap: 'pretty' } as React.CSSProperties}>{ps.blurb}</p>
              <button onClick={() => buyPass(ps.id)} className="ae-pass-btn" style={{ width: '100%', marginTop: 4, cursor: 'pointer', font: `700 14px/1 ${F}`, color: 'var(--accent)', background: 'var(--accent-soft)', border: '1px solid transparent', padding: 13, borderRadius: 11, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 7 }}>Buy {ps.label}<Icon name="arrow-right" size={14} /></button>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 'clamp(18px,3vw,36px)', marginTop: 'clamp(30px,4vw,44px)', paddingTop: 26, borderTop: '1px solid var(--border-subtle)' }}>
          <Trust icon="shield-check" color="var(--success)" label="Secure UPI & card payments" />
          <Trust icon="refresh-cw" color="var(--accent)" label="Cancel anytime" />
          <Trust icon="monitor-smartphone" color="var(--stat)" label="Works on all your devices" />
        </div>
      </div>
    </div>
  );
}

function Trust({ icon, color, label }: { icon: string; color: string; label: string }) {
  return <div style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}><Icon name={icon} size={17} color={color} /><span style={{ font: `600 13px/1 ${F}`, color: 'var(--text-secondary)' }}>{label}</span></div>;
}
