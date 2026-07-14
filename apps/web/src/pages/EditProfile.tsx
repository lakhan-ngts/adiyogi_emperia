import { BackHeader } from '../components/Header';
import { Icon } from '../components/Icon';
import { FavSportCombo } from '../components/FavSportCombo';
import { useNav } from '../lib/nav';

const F = 'var(--font-system)';

export function EditProfile() {
  const nav = useNav();
  const label = (t: string) => <label style={{ font: `600 12px/1 ${F}`, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '.04em', display: 'block', marginBottom: 8 }}>{t}</label>;

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-app)', paddingBottom: 60 }} className="ae-screen">
      <BackHeader title="Edit profile" maxWidth={640} />
      <div style={{ maxWidth: 640, margin: '0 auto', width: '100%', padding: 'clamp(20px,3vw,32px) clamp(16px,4vw,40px)' }}>
        <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 18, padding: 'clamp(22px,3vw,30px)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginBottom: 26 }}>
            <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'var(--grad-brand)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', font: `800 26px/1 var(--font-display)`, flex: 'none', boxShadow: '0 8px 20px rgba(255,107,26,.28)' }}>AM</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <button className="h-bg" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, border: '1px solid var(--border)', background: 'var(--card)', cursor: 'pointer', font: `700 13px/1 ${F}`, color: 'var(--text-primary)', padding: '10px 16px', borderRadius: 10, width: 'fit-content' }}><Icon name="camera" size={15} />Change photo</button>
              <span style={{ font: `500 11px/1 ${F}`, color: 'var(--text-tertiary)' }}>JPG or PNG, up to 5 MB</span>
            </div>
          </div>

          {label('Full name')}
          <div className="ae-field" style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'var(--bg-app)', border: '1px solid var(--border)', borderRadius: 12, padding: '0 14px', height: 52, marginBottom: 16 }}>
            <Icon name="user" size={18} color="var(--text-tertiary)" />
            <input type="text" defaultValue="Aarav Mehta" placeholder="Your full name" style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', font: `600 15px/1 ${F}`, color: 'var(--text-primary)' }} />
          </div>

          {label('Mobile number')}
          <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '0 12px', background: 'var(--bg-app)', border: '1px solid var(--border)', borderRadius: 12, height: 52, flex: 'none' }}><span style={{ font: '700 16px/1' }}>🇮🇳</span><span className="ae-tnum" style={{ font: `600 15px/1 ${F}`, color: 'var(--text-primary)' }}>+91</span></div>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 10, background: 'var(--bg-app)', border: '1px solid var(--border)', borderRadius: 12, padding: '0 14px', height: 52 }}>
              <input type="tel" defaultValue="98765 43210" placeholder="98765 43210" className="ae-tnum" style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', font: `600 15px/1 ${F}`, color: 'var(--text-primary)', letterSpacing: '.02em' }} />
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, font: `700 10px/1 ${F}`, letterSpacing: '.06em', color: 'var(--success)', background: 'rgba(22,163,74,.1)', padding: '5px 8px', borderRadius: 6 }}><Icon name="badge-check" size={12} />VERIFIED</span>
            </div>
          </div>

          {label('Email')}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'var(--bg-app)', border: '1px solid var(--border)', borderRadius: 12, padding: '0 14px', height: 52, marginBottom: 20 }}>
            <Icon name="mail" size={18} color="var(--text-tertiary)" />
            <input type="email" defaultValue="aarav@gmail.com" placeholder="you@email.com" style={{ flex: 1, border: 'none', outline: 'none', background: 'transparent', font: `600 15px/1 ${F}`, color: 'var(--text-primary)' }} />
          </div>

          <label style={{ font: `600 12px/1 ${F}`, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '.04em', display: 'block', marginBottom: 10 }}>Favourite sports</label>
          <div style={{ marginBottom: 28 }}><FavSportCombo /></div>

          <div style={{ display: 'flex', gap: 10 }}>
            <button onClick={nav.profile} className="h-bright" style={{ flex: 1, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 9, border: 'none', cursor: 'pointer', font: `700 15px/1 ${F}`, color: '#fff', background: 'var(--grad-brand)', padding: 15, borderRadius: 12, boxShadow: '0 8px 18px rgba(255,107,26,.28)' }}><Icon name="check" size={17} />Save changes</button>
            <button onClick={nav.profile} className="h-bg" style={{ cursor: 'pointer', font: `700 14px/1 ${F}`, color: 'var(--text-primary)', background: 'var(--card)', border: '1px solid var(--border)', padding: '15px 22px', borderRadius: 12 }}>Cancel</button>
          </div>
        </div>
      </div>
    </div>
  );
}
