import { Icon } from '../../components/Icon';
import { FavSportCombo } from '../../components/FavSportCombo';
import { useNav } from '../../lib/nav';
import { useWidth } from '../../lib/useWidth';

const F = 'var(--font-system)';
const LOGO_LIGHT = '/assets/logo/logo-full-light.png';

export function Signup() {
  const nav = useNav();
  const { isDesktop } = useWidth();
  const label = (t: string, extra?: React.ReactNode) => <label style={{ font: `600 12px/1 ${F}`, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '.04em', display: 'block', marginBottom: 8 }}>{t}{extra}</label>;

  return (
    <div style={{ minHeight: '100vh', position: 'relative', display: 'flex', flexDirection: 'column', background: '#0A0A0F', overflow: 'hidden' }} className="ae-screen">
      <img src="/assets/img/player-stage.jpg" alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.4 }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(115deg,rgba(10,10,15,0.96) 0%,rgba(10,10,15,0.72) 50%,rgba(232,90,12,0.3) 100%)' }} />
      <div style={{ position: 'relative', zIndex: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px clamp(18px,5vw,48px)' }}>
        <img src={LOGO_LIGHT} alt="Adiyogi Emperia" style={{ height: 26, cursor: 'pointer' }} onClick={nav.home} />
        <button onClick={nav.home} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, border: '1px solid rgba(255,255,255,0.22)', background: 'rgba(255,255,255,0.08)', cursor: 'pointer', font: `600 13px/1 ${F}`, color: '#fff', padding: '10px 14px', borderRadius: 10 }}><Icon name="arrow-left" size={15} />Back to site</button>
      </div>
      <div style={{ flex: 1, position: 'relative', zIndex: 1, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'clamp(28px,5vw,64px)', maxWidth: 1160, margin: '0 auto', width: '100%', padding: 'clamp(20px,4vw,48px) clamp(18px,5vw,48px) 56px' }}>
        {isDesktop && (
          <div style={{ flex: '1 1 360px', color: '#fff' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, font: `800 11px/1 ${F}`, letterSpacing: '.16em', color: '#fff', background: 'var(--grad-live)', padding: '7px 12px', borderRadius: 999 }}><span style={{ width: 6, height: 6, borderRadius: '50%', background: '#fff', animation: 'ae-pulse 1.1s ease-in-out infinite' }} />2M+ FANS INSIDE</span>
            <h1 style={{ font: `800 clamp(2.2rem,3.6vw,3.4rem)/1.03 var(--font-display)`, letterSpacing: '.01em', margin: '20px 0 0', textTransform: 'uppercase' }}>Join the stadium.<br />Never miss a ball.</h1>
            <p style={{ font: `500 16px/1.55 ${F}`, color: 'rgba(255,255,255,0.8)', margin: '16px 0 0', maxWidth: '38ch' }}>Free forever to start. Live scores, highlights and your leagues — personalised to the teams you love.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 30 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}><span style={{ width: 34, height: 34, borderRadius: 9, background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><Icon name="zap" size={17} color="var(--ae-orange-300)" /></span><span style={{ font: `600 14px/1.3 ${F}`, color: 'rgba(255,255,255,0.9)' }}>Live in under 30 seconds — just your number</span></div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}><span style={{ width: 34, height: 34, borderRadius: 9, background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><Icon name="badge-check" size={17} color="var(--ae-orange-300)" /></span><span style={{ font: `600 14px/1.3 ${F}`, color: 'rgba(255,255,255,0.9)' }}>No card needed for the free plan</span></div>
            </div>
          </div>
        )}
        <div style={{ flex: '0 1 452px', width: '100%', marginLeft: 'auto', background: 'var(--card)', borderRadius: 20, boxShadow: '0 30px 70px rgba(0,0,0,.5)', padding: 'clamp(24px,3vw,34px)' }}>
          <h2 style={{ font: `800 26px/1.1 ${F}`, letterSpacing: '-.01em', color: 'var(--text-primary)', margin: 0 }}>Create your account</h2>
          <p style={{ font: `500 14px/1.5 ${F}`, color: 'var(--text-secondary)', margin: '8px 0 24px' }}>Already a member? <span onClick={nav.login} style={{ color: 'var(--accent)', fontWeight: 700, cursor: 'pointer' }}>Log in</span></p>

          {label('Full name')}
          <FieldInput icon="user" placeholder="Your full name" />
          {label('Mobile number')}
          <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '0 12px', background: 'var(--bg-app)', border: '1px solid var(--border)', borderRadius: 12, height: 52, flex: 'none' }}><span style={{ font: '700 16px/1' }}>🇮🇳</span><span className="ae-tnum" style={{ font: `600 15px/1 ${F}`, color: 'var(--text-primary)' }}>+91</span><Icon name="chevron-down" size={14} color="var(--text-tertiary)" /></div>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', background: 'var(--bg-app)', border: '1px solid var(--border)', borderRadius: 12, padding: '0 14px', height: 52 }}><input type="tel" placeholder="98765 43210" className="ae-tnum" style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', font: `600 15px/1 ${F}`, color: 'var(--text-primary)', letterSpacing: '.02em' }} /></div>
          </div>
          {label('Email')}
          <FieldInput icon="mail" placeholder="you@email.com" type="email" />
          <label style={{ font: `600 12px/1 ${F}`, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '.04em', display: 'block', marginBottom: 10 }}>Favourite sports</label>
          <div style={{ marginBottom: 20 }}><FavSportCombo /></div>
          {label('Referral code ', <span style={{ color: 'var(--text-tertiary)', textTransform: 'none', letterSpacing: 0, fontWeight: 500 }}>(optional)</span>)}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'var(--bg-app)', border: '1px solid var(--border)', borderRadius: 12, padding: '0 14px', height: 52, marginBottom: 24 }}><Icon name="gift" size={18} color="var(--text-tertiary)" /><input type="text" placeholder="STADIUM50" style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', font: `600 15px/1 ${F}`, color: 'var(--text-primary)', textTransform: 'uppercase', letterSpacing: '.04em' }} /></div>

          <button onClick={nav.otp} className="h-bright" style={{ width: '100%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 9, border: 'none', cursor: 'pointer', font: `700 15px/1 ${F}`, color: '#fff', background: 'var(--grad-brand)', padding: 16, borderRadius: 12, boxShadow: '0 8px 18px rgba(255,107,26,.28)' }}>Create account<Icon name="arrow-right" size={18} /></button>
          <p style={{ font: `500 11px/1.6 ${F}`, color: 'var(--text-tertiary)', textAlign: 'center', margin: '16px 0 0' }}>By continuing you agree to our <span style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>Terms</span> &amp; <span style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>Privacy Policy</span>.</p>
        </div>
      </div>
    </div>
  );
}

function FieldInput({ icon, placeholder, type = 'text' }: { icon: string; placeholder: string; type?: string }) {
  return (
    <div className="ae-field" style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'var(--bg-app)', border: '1px solid var(--border)', borderRadius: 12, padding: '0 14px', height: 52, marginBottom: 16 }}>
      <Icon name={icon} size={18} color="var(--text-tertiary)" />
      <input type={type} placeholder={placeholder} style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', font: `600 15px/1 ${F}`, color: 'var(--text-primary)' }} />
    </div>
  );
}
