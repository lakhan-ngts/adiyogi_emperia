import { BackHeader } from '../components/Header';
import { Icon } from '../components/Icon';
import { PlanCard } from '../components/PlanCard';
import { useGo, useRouteState, useNav } from '../lib/nav';
import { plans, planNums, fmt, GST_RATE } from '../data/mock-data';

const F = 'var(--font-system)';

type Step = 'manage' | 'choose' | 'checkout' | 'success';
type SelPlan = { label: string; price: string; period: string; priceNum: number };

const TITLES: Record<Step, string> = { manage: 'Manage subscription', choose: 'Change plan', checkout: 'Checkout', success: 'Payment successful' };

export function Subscription({ step }: { step: Step }) {
  const go = useGo();
  const nav = useNav();
  const selPlan = useRouteState<SelPlan>('selPlan') || { label: 'Pro Annual', price: '₹999', period: '/ yr', priceNum: 999 };

  const baseN = selPlan.priceNum || 0;
  const gstN = Math.round(baseN * GST_RATE);

  const choosePlan = (id: string) => {
    const p = plans.find((x) => x.id === id)!;
    go('/subscribe/checkout', { selPlan: { label: p.label, price: p.price, period: p.period, priceNum: planNums[id] } });
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-app)', paddingBottom: 60 }} className="ae-screen">
      {/* Success is terminal — Back goes home; otherwise browser back. */}
      <BackHeader title={TITLES[step]} maxWidth={900} />
      <div style={{ maxWidth: 900, margin: '0 auto', width: '100%', padding: 'clamp(20px,3vw,32px) clamp(16px,4vw,40px)' }}>
        {step === 'manage' && <Manage onChange={() => go('/subscribe/choose')} onViewAll={nav.plans} />}
        {step === 'choose' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(270px,1fr))', gap: 'clamp(16px,2vw,22px)', alignItems: 'stretch' }}>
            {plans.map((p) => <PlanCard key={p.id} p={p} onChoose={() => choosePlan(p.id)} />)}
          </div>
        )}
        {step === 'checkout' && <Checkout selPlan={selPlan} base={fmt(baseN)} gst={fmt(gstN)} total={fmt(baseN + gstN)} onPay={() => go('/subscribe/success', { selPlan })} />}
        {step === 'success' && <Success selPlan={selPlan} total={fmt(baseN + gstN)} onWatch={nav.home} onManage={() => go('/subscribe', { selPlan })} />}
      </div>
    </div>
  );
}

function Manage({ onChange, onViewAll }: { onChange: () => void; onViewAll: () => void }) {
  const bills = [
    { date: '22 Mar 2026', label: 'Pro Annual', amt: '₹999' },
    { date: '22 Mar 2025', label: 'Pro Annual', amt: '₹999' },
    { date: '22 Feb 2025', label: 'Pro Monthly', amt: '₹149' },
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ position: 'relative', borderRadius: 18, overflow: 'hidden', background: 'var(--grad-brand)', padding: 24, color: '#fff' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, font: `800 10px/1 ${F}`, letterSpacing: '.12em', background: 'rgba(255,255,255,0.22)', padding: '6px 10px', borderRadius: 999 }}><Icon name="crown" size={12} />PRO ANNUAL</div>
          <span style={{ font: `600 12px/1 ${F}`, color: 'rgba(255,255,255,0.9)' }}>Renews 22 Mar 2027</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, margin: '18px 0 4px' }}><span style={{ font: `800 42px/0.9 var(--font-display)` }}>₹999</span><span style={{ font: `600 14px/1 ${F}`, color: 'rgba(255,255,255,0.85)' }}>/ yr · ₹83/mo</span></div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 9, margin: '18px 0 22px' }}>
          {['Every match in Full HD, ad-free', '4K streams where available', 'Every league pass included'].map((t) => (
            <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 9 }}><Icon name="check" size={16} /><span style={{ font: `500 13px/1.3 ${F}`, color: 'rgba(255,255,255,0.94)' }}>{t}</span></div>
          ))}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <button onClick={onChange} className="h-bright-dark" style={{ border: 'none', cursor: 'pointer', font: `700 13px/1 ${F}`, color: 'var(--accent)', background: '#fff', padding: '13px 20px', borderRadius: 11 }}>Change plan</button>
          <button onClick={onViewAll} style={{ cursor: 'pointer', font: `700 13px/1 ${F}`, color: '#fff', background: 'rgba(255,255,255,0.16)', border: '1px solid rgba(255,255,255,0.35)', padding: '13px 20px', borderRadius: 11 }}>View all plans</button>
        </div>
      </div>

      <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 16, padding: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}><h3 style={{ font: `700 15px/1 ${F}`, color: 'var(--text-primary)', margin: 0 }}>Payment method</h3><span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, font: `700 10px/1 ${F}`, letterSpacing: '.06em', color: '#3395FF', background: 'rgba(51,149,255,0.1)', padding: '6px 9px', borderRadius: 7 }}><Icon name="shield-check" size={12} />RAZORPAY</span></div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 40, height: 40, borderRadius: 10, background: 'var(--accent-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><Icon name="smartphone" size={18} color="var(--accent)" /></div>
          <div style={{ flex: 1 }}><div style={{ font: `700 14px/1.1 ${F}`, color: 'var(--text-primary)' }}>UPI · aarav@okhdfc</div><div style={{ font: `500 12px/1 ${F}`, color: 'var(--text-tertiary)', marginTop: 4 }}>Auto-pay mandate · managed via Razorpay</div></div>
        </div>
      </div>

      <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 16, padding: 20 }}>
        <h3 style={{ font: `700 15px/1 ${F}`, color: 'var(--text-primary)', margin: '0 0 6px' }}>Billing history</h3>
        {bills.map((b, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '13px 0', borderBottom: i < bills.length - 1 ? '1px solid var(--border-subtle)' : 'none' }}>
            <span className="ae-tnum" style={{ font: `600 13px/1 ${F}`, color: 'var(--text-primary)', width: 104, flex: 'none' }}>{b.date}</span>
            <span style={{ flex: 1, font: `500 13px/1 ${F}`, color: 'var(--text-secondary)' }}>{b.label}</span>
            <span className="ae-tnum" style={{ font: `700 13px/1 ${F}`, color: 'var(--text-primary)' }}>{b.amt}</span>
            <span style={{ font: `800 9px/1 ${F}`, letterSpacing: '.08em', color: 'var(--success)', background: 'rgba(22,163,74,.1)', padding: '5px 7px', borderRadius: 6 }}>PAID</span>
            <Icon name="download" size={16} color="var(--text-tertiary)" style={{ cursor: 'pointer' }} />
          </div>
        ))}
      </div>
      <button className="h-bg" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 9, border: '1px solid var(--border)', background: 'var(--card)', cursor: 'pointer', font: `700 14px/1 ${F}`, color: 'var(--live)', padding: 15, borderRadius: 12 }}><Icon name="circle-x" size={17} />Cancel subscription</button>
    </div>
  );
}

function Checkout({ selPlan, base, gst, total, onPay }: { selPlan: SelPlan; base: string; gst: string; total: string; onPay: () => void }) {
  const methods = [['smartphone', 'UPI'], ['credit-card', 'Cards'], ['landmark', 'Net banking'], ['wallet', 'Wallets']];
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, alignItems: 'flex-start' }}>
      <div style={{ flex: '1 1 340px', minWidth: 'min(100%,340px)', background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 16, padding: 20 }}>
        <h3 style={{ font: `700 15px/1 ${F}`, color: 'var(--text-primary)', margin: '0 0 16px' }}>Payment</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: 13, background: 'var(--sunken)', border: '1px solid var(--border)', borderRadius: 13, padding: 15 }}>
          <div style={{ width: 44, height: 44, borderRadius: 11, background: '#0A0A0F', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><Icon name="shield-check" size={22} color="#3395FF" /></div>
          <div style={{ flex: 1, minWidth: 0 }}><div style={{ font: `700 14px/1.2 ${F}`, color: 'var(--text-primary)' }}>Secure checkout by Razorpay</div><div style={{ font: `500 12px/1.4 ${F}`, color: 'var(--text-tertiary)', marginTop: 4 }}>Choose UPI, card, net-banking or wallet on the next step.</div></div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 14 }}>
          {methods.map(([ic, l]) => <span key={l} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, height: 34, padding: '0 12px', borderRadius: 9, background: 'var(--card)', border: '1px solid var(--border)', font: `600 12px/1 ${F}`, color: 'var(--text-secondary)' }}><Icon name={ic} size={14} color="var(--accent)" />{l}</span>)}
        </div>
      </div>
      <div style={{ flex: '0 1 320px', minWidth: 'min(100%,300px)', background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 16, padding: 20 }}>
        <h3 style={{ font: `700 15px/1 ${F}`, color: 'var(--text-primary)', margin: '0 0 16px' }}>Order summary</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, paddingBottom: 14, borderBottom: '1px solid var(--border-subtle)' }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--grad-brand)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><Icon name="crown" size={18} color="#fff" /></div>
          <div style={{ flex: 1 }}><div style={{ font: `700 14px/1.1 ${F}`, color: 'var(--text-primary)' }}>{selPlan.label}</div><div style={{ font: `500 12px/1 ${F}`, color: 'var(--text-tertiary)', marginTop: 4 }}>{selPlan.price} {selPlan.period}</div></div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '13px 0 6px' }}><span style={{ font: `500 13px/1 ${F}`, color: 'var(--text-secondary)' }}>Subtotal</span><span className="ae-tnum" style={{ font: `600 13px/1 ${F}`, color: 'var(--text-primary)' }}>{base}</span></div>
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0 13px', borderBottom: '1px solid var(--border-subtle)' }}><span style={{ font: `500 13px/1 ${F}`, color: 'var(--text-secondary)' }}>GST (18%)</span><span className="ae-tnum" style={{ font: `600 13px/1 ${F}`, color: 'var(--text-primary)' }}>{gst}</span></div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '14px 0 18px' }}><span style={{ font: `700 14px/1 ${F}`, color: 'var(--text-primary)' }}>Total</span><span className="ae-tnum" style={{ font: `800 24px/1 var(--font-display)`, color: 'var(--text-primary)' }}>{total}</span></div>
        <button onClick={onPay} className="h-bright" style={{ width: '100%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 9, border: 'none', cursor: 'pointer', font: `700 15px/1 ${F}`, color: '#fff', background: 'var(--grad-brand)', padding: 15, borderRadius: 12, boxShadow: '0 8px 18px rgba(255,107,26,.28)' }}><Icon name="lock" size={16} />Pay {total} with Razorpay</button>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, marginTop: 12 }}><Icon name="shield-check" size={14} color="var(--success)" /><span style={{ font: `500 11px/1 ${F}`, color: 'var(--text-tertiary)' }}>Secured by Razorpay · Cancel anytime</span></div>
      </div>
    </div>
  );
}

function Success({ selPlan, total, onWatch, onManage }: { selPlan: SelPlan; total: string; onWatch: () => void; onManage: () => void }) {
  return (
    <div style={{ maxWidth: 460, margin: '24px auto 0', background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 20, padding: '36px 28px', textAlign: 'center' }}>
      <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'rgba(22,163,74,.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}><Icon name="check" size={36} color="var(--success)" /></div>
      <h2 style={{ font: `800 24px/1.15 ${F}`, letterSpacing: '-.01em', color: 'var(--text-primary)', margin: 0 }}>Payment successful</h2>
      <p style={{ font: `500 14px/1.55 ${F}`, color: 'var(--text-secondary)', margin: '10px 0 0' }}>You're now on <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{selPlan.label}</span>. A receipt has been sent to aarav@gmail.com.</p>
      <div style={{ display: 'flex', justifyContent: 'space-between', background: 'var(--bg-app)', border: '1px solid var(--border-subtle)', borderRadius: 12, padding: '14px 16px', margin: '22px 0 6px' }}><span style={{ font: `500 13px/1 ${F}`, color: 'var(--text-secondary)' }}>Amount paid</span><span className="ae-tnum" style={{ font: `800 15px/1 var(--font-display)`, color: 'var(--text-primary)' }}>{total}</span></div>
      <div style={{ display: 'flex', justifyContent: 'space-between', background: 'var(--bg-app)', border: '1px solid var(--border-subtle)', borderRadius: 12, padding: '14px 16px' }}><span style={{ font: `500 13px/1 ${F}`, color: 'var(--text-secondary)' }}>Receipt ID</span><span className="ae-tnum" style={{ font: `600 13px/1 ${F}`, color: 'var(--text-primary)' }}>AE-2026-08412</span></div>
      <button onClick={onWatch} className="h-bright" style={{ width: '100%', marginTop: 24, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 9, border: 'none', cursor: 'pointer', font: `700 15px/1 ${F}`, color: '#fff', background: 'var(--grad-brand)', padding: 15, borderRadius: 12, boxShadow: '0 8px 18px rgba(255,107,26,.28)' }}><Icon name="play" size={17} />Start watching</button>
      <button onClick={onManage} className="h-bg" style={{ width: '100%', marginTop: 10, cursor: 'pointer', font: `700 14px/1 ${F}`, color: 'var(--text-primary)', background: 'var(--card)', border: '1px solid var(--border)', padding: 14, borderRadius: 12 }}>Manage subscription</button>
    </div>
  );
}
