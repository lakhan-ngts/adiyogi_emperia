import { Icon } from '../../components/Icon';
import { useNav } from '../../lib/nav';
import { useWidth } from '../../lib/useWidth';

const F = 'var(--font-system)';

export function Login() {
  const nav = useNav();
  const { isDesktop } = useWidth();

  return (
    <div style={{ minHeight: '100vh', position: 'relative', display: 'flex', flexDirection: 'column', background: '#0A0A0F', overflow: 'hidden' }} className="ae-screen">
      <img src="/assets/img/match-hero.jpg" alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.42 }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(115deg,rgba(10,10,15,0.96) 0%,rgba(10,10,15,0.72) 50%,rgba(232,90,12,0.28) 100%)' }} />
      <div style={{ position: 'relative', zIndex: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px clamp(18px,5vw,48px)' }}>
        <img src="/assets/logo/logo-full-light.png" alt="Adiyogi Emperia" style={{ height: 26, cursor: 'pointer' }} onClick={nav.home} />
        <button onClick={nav.home} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, border: '1px solid rgba(255,255,255,0.22)', background: 'rgba(255,255,255,0.08)', cursor: 'pointer', font: `600 13px/1 ${F}`, color: '#fff', padding: '10px 14px', borderRadius: 10 }}><Icon name="arrow-left" size={15} />Back to site</button>
      </div>
      <div style={{ flex: 1, position: 'relative', zIndex: 1, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'clamp(28px,5vw,64px)', maxWidth: 1160, margin: '0 auto', width: '100%', padding: 'clamp(20px,4vw,48px) clamp(18px,5vw,48px) 56px' }}>
        {isDesktop && (
          <div style={{ flex: '1 1 380px', color: '#fff' }}>
            <img src="/assets/logo/logo-mark.png" alt="" style={{ height: 52, marginBottom: 24 }} />
            <h1 style={{ font: `800 clamp(2.4rem,4vw,3.6rem)/1.02 var(--font-display)`, letterSpacing: '.01em', margin: 0, textTransform: 'uppercase' }}>Welcome back<br />to the stadium.</h1>
            <p style={{ font: `500 16px/1.55 ${F}`, color: 'rgba(255,255,255,0.8)', margin: '16px 0 0', maxWidth: '36ch' }}>Your matches are still live. Pick up right where you left off.</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 32, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.16)', borderRadius: 14, padding: '14px 16px', maxWidth: 320, backdropFilter: 'blur(8px)' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, height: 22, padding: '0 9px', borderRadius: 999, background: 'var(--live)', color: '#fff', font: `800 10px/1 ${F}`, letterSpacing: '.14em', flex: 'none' }}><span style={{ width: 5, height: 5, borderRadius: '50%', background: '#fff', animation: 'ae-pulse 1.1s ease-in-out infinite' }} />LIVE</span>
              <div><div className="ae-tnum" style={{ font: `700 15px/1 ${F}`, color: '#fff' }}>MUM 186/4 · DC 174/9</div><div style={{ font: `500 11px/1 ${F}`, color: 'rgba(255,255,255,0.6)', marginTop: 4 }}>Bharat Cup T20 · resuming now</div></div>
            </div>
          </div>
        )}
        <div style={{ flex: '0 1 452px', width: '100%', marginLeft: 'auto', background: 'var(--card)', borderRadius: 20, boxShadow: '0 30px 70px rgba(0,0,0,.5)', padding: 'clamp(26px,3vw,38px)' }}>
          <h2 style={{ font: `800 26px/1.1 ${F}`, letterSpacing: '-.01em', color: 'var(--text-primary)', margin: 0 }}>Log in</h2>
          <p style={{ font: `500 14px/1.5 ${F}`, color: 'var(--text-secondary)', margin: '8px 0 26px' }}>Enter your number — we'll text you a code.</p>
          <label style={{ font: `600 12px/1 ${F}`, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '.04em', display: 'block', marginBottom: 8 }}>Mobile number</label>
          <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '0 12px', background: 'var(--bg-app)', border: '1px solid var(--border)', borderRadius: 12, height: 54, flex: 'none' }}><span style={{ font: '700 16px/1' }}>🇮🇳</span><span className="ae-tnum" style={{ font: `600 16px/1 ${F}`, color: 'var(--text-primary)' }}>+91</span><Icon name="chevron-down" size={14} color="var(--text-tertiary)" /></div>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', background: 'var(--bg-app)', border: '1px solid var(--border)', borderRadius: 12, padding: '0 16px', height: 54 }}><input type="tel" placeholder="98765 43210" className="ae-tnum" style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', font: `600 17px/1 ${F}`, color: 'var(--text-primary)', letterSpacing: '.02em' }} /></div>
          </div>
          <button onClick={nav.otp} className="h-bright" style={{ width: '100%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 9, border: 'none', cursor: 'pointer', font: `700 15px/1 ${F}`, color: '#fff', background: 'var(--grad-brand)', padding: 16, borderRadius: 12, boxShadow: '0 8px 18px rgba(255,107,26,.28)' }}>Send OTP<Icon name="arrow-right" size={18} /></button>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '24px 0 20px' }}><div style={{ flex: 1, height: 1, background: 'var(--border-subtle)' }} /><span style={{ font: `600 11px/1 ${F}`, color: 'var(--text-tertiary)', letterSpacing: '.14em' }}>OR</span><div style={{ flex: 1, height: 1, background: 'var(--border-subtle)' }} /></div>
          <button className="h-bg" style={{ width: '100%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 12, cursor: 'pointer', height: 52, borderRadius: 12, background: 'var(--card)', border: '1px solid var(--border)', color: 'var(--text-primary)', font: `600 15px/1 ${F}` }}>
            <svg width="20" height="20" viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.7-6.1 8-11.3 8a12 12 0 1 1 7.9-21.1l5.7-5.7C34 6.5 29.3 4.5 24 4.5 13.2 4.5 4.5 13.2 4.5 24S13.2 43.5 24 43.5c10.7 0 19.3-8.7 19.3-19.5 0-1.2-.1-2.3-.3-3.5z"></path><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 16 19 12.5 24 12.5c3 0 5.8 1.1 7.9 3l5.7-5.7C34 6.5 29.3 4.5 24 4.5 16.3 4.5 9.7 8.9 6.3 14.7z"></path><path fill="#4CAF50" d="M24 43.5c5.2 0 9.9-2 13.5-5.2l-6.2-5.2c-2 1.4-4.4 2.2-7.3 2.2-5.2 0-9.6-3.3-11.3-8L6.1 32C9.4 38.2 16.2 43.5 24 43.5z"></path><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.2 4.2-4 5.7l6.2 5.2c-.4.4 6.5-4.7 6.5-14.9 0-1.2-.1-2.3-.4-3.5z"></path></svg>
            Continue with Google
          </button>
          <p style={{ font: `500 14px/1.5 ${F}`, color: 'var(--text-secondary)', textAlign: 'center', margin: '24px 0 0' }}>New here? <span onClick={nav.signup} style={{ color: 'var(--accent)', fontWeight: 700, cursor: 'pointer' }}>Create an account</span></p>
        </div>
      </div>
    </div>
  );
}
