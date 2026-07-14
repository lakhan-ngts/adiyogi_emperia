import { Icon } from '../../components/Icon';
import { useApp } from '../../state/AppContext';
import { useNav } from '../../lib/nav';

const F = 'var(--font-system)';

export function Otp() {
  const app = useApp();
  const nav = useNav();
  // Prefilled "4 2 8 _ _ _" per the prototype; the next empty box shows a caret.
  const otp = ['4', '2', '8', '', '', ''];
  const firstEmpty = otp.indexOf('');

  const verify = () => {
    // Completing OTP signs the user in, clears history and returns Home (§5).
    app.signIn();
    nav.home();
  };

  return (
    <div style={{ minHeight: '100vh', position: 'relative', display: 'flex', flexDirection: 'column', background: '#0A0A0F', overflow: 'hidden' }} className="ae-screen">
      <img src="/assets/img/match-hero.jpg" alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.4 }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(115deg,rgba(10,10,15,0.96) 0%,rgba(10,10,15,0.74) 55%,rgba(232,90,12,0.26) 100%)' }} />
      <div style={{ position: 'relative', zIndex: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px clamp(18px,5vw,48px)' }}>
        <img src="/assets/logo/logo-full-light.png" alt="Adiyogi Emperia" style={{ height: 26, cursor: 'pointer' }} onClick={nav.home} />
        <button onClick={nav.login} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, border: '1px solid rgba(255,255,255,0.22)', background: 'rgba(255,255,255,0.08)', cursor: 'pointer', font: `600 13px/1 ${F}`, color: '#fff', padding: '10px 14px', borderRadius: 10 }}><Icon name="arrow-left" size={15} />Back</button>
      </div>
      <div style={{ flex: 1, position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px clamp(18px,5vw,48px) 56px' }}>
        <div style={{ width: '100%', maxWidth: 452, background: 'var(--card)', borderRadius: 20, boxShadow: '0 30px 70px rgba(0,0,0,.5)', padding: 'clamp(28px,3vw,40px)' }}>
          <div style={{ width: 56, height: 56, borderRadius: 15, background: 'var(--accent-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}><Icon name="message-square-lock" size={26} color="var(--accent)" /></div>
          <h2 style={{ font: `800 26px/1.1 ${F}`, letterSpacing: '-.01em', color: 'var(--text-primary)', margin: 0 }}>Verify your number</h2>
          <p style={{ font: `500 14px/1.5 ${F}`, color: 'var(--text-secondary)', margin: '8px 0 4px' }}>Code sent to <span className="ae-tnum" style={{ color: 'var(--text-primary)', fontWeight: 700 }}>+91 98765 43210</span></p>
          <span onClick={nav.login} style={{ font: `600 13px/1 ${F}`, color: 'var(--accent)', cursor: 'pointer' }}>Change number</span>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: 10, margin: '26px 0 18px' }}>
            {otp.map((d, i) => {
              if (i === firstEmpty) {
                return <div key={i} style={{ height: 60, borderRadius: 12, background: 'var(--card)', border: '2px solid var(--accent)', boxShadow: '0 0 0 4px rgba(255,107,26,.18)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><span style={{ width: 2, height: 24, background: 'var(--accent)', borderRadius: 1, animation: 'ae-blink 1s steps(2) infinite' }} /></div>;
              }
              if (d) {
                return <div key={i} className="ae-tnum" style={{ height: 60, borderRadius: 12, background: 'var(--bg-app)', border: '2px solid var(--border-strong)', display: 'flex', alignItems: 'center', justifyContent: 'center', font: `800 26px/1 var(--font-display)`, color: 'var(--text-primary)' }}>{d}</div>;
              }
              return <div key={i} style={{ height: 60, borderRadius: 12, background: 'var(--bg-app)', border: '2px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }} />;
            })}
          </div>

          <div style={{ font: `500 13px/1.5 ${F}`, color: 'var(--text-secondary)', marginBottom: 26 }}>Didn't get it? Resend in <span className="ae-tnum" style={{ fontWeight: 700, color: 'var(--text-primary)' }}>00:43</span></div>

          <button onClick={verify} className="h-bright" style={{ width: '100%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 9, border: 'none', cursor: 'pointer', font: `700 15px/1 ${F}`, color: '#fff', background: 'var(--grad-brand)', padding: 16, borderRadius: 12, boxShadow: '0 8px 18px rgba(255,107,26,.28)' }}>Verify &amp; continue<Icon name="arrow-right" size={18} /></button>
        </div>
      </div>
    </div>
  );
}
