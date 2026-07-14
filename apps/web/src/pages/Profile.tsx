import { BackHeader } from '../components/Header';
import { Icon } from '../components/Icon';
import { useApp } from '../state/AppContext';
import { useNav, useGo } from '../lib/nav';
import { profileMenu, USER } from '../data/mock-data';

const F = 'var(--font-system)';

export function Profile() {
  const app = useApp();
  const nav = useNav();
  const go = useGo();

  const openItem = (mi: (typeof profileMenu)[number]) => {
    if (mi.sub) nav.sub('manage');
    else nav.profileSec(mi.k);
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-app)', paddingBottom: 40 }} className="ae-screen">
      <BackHeader title="My profile" maxWidth={1000} />
      <div style={{ maxWidth: 1000, margin: '0 auto', width: '100%', padding: 'clamp(20px,3vw,32px) clamp(16px,4vw,40px)', display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'flex-start' }}>
        <div style={{ flex: '1 1 320px', minWidth: 'min(100%,320px)', display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 18, padding: 24, textAlign: 'center' }}>
            <div style={{ width: 88, height: 88, borderRadius: '50%', background: 'var(--grad-brand)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', font: `800 30px/1 var(--font-display)`, margin: '0 auto 14px', boxShadow: '0 10px 24px rgba(255,107,26,.3)' }}>{USER.initials}</div>
            <div style={{ font: `800 20px/1.1 ${F}`, color: 'var(--text-primary)' }}>{USER.name}</div>
            <div style={{ font: `500 13px/1 ${F}`, color: 'var(--text-tertiary)', marginTop: 6 }}>{USER.phone} · {USER.email}</div>
            <button onClick={() => go('/profile/edit')} className="h-bg" style={{ marginTop: 16, border: '1px solid var(--border)', background: 'var(--card)', cursor: 'pointer', font: `700 13px/1 ${F}`, color: 'var(--text-primary)', padding: '11px 20px', borderRadius: 10 }}>Edit profile</button>
          </div>
          <div style={{ position: 'relative', borderRadius: 18, overflow: 'hidden', background: 'var(--grad-brand)', padding: 22, color: '#fff' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}><div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, font: `800 10px/1 ${F}`, letterSpacing: '.12em', background: 'rgba(255,255,255,0.22)', padding: '6px 10px', borderRadius: 999 }}><Icon name="crown" size={12} />PRO ANNUAL</div><span style={{ font: `600 12px/1 ${F}`, color: 'rgba(255,255,255,0.9)' }}>Renews 22 Mar 2027</span></div>
            <div style={{ font: `800 22px/1.1 ${F}`, margin: '16px 0 6px' }}>You're all-access.</div>
            <div style={{ font: `500 13px/1.4 ${F}`, color: 'rgba(255,255,255,0.9)', marginBottom: 16 }}>Ad-free Full HD & every league pass included.</div>
            <button onClick={() => nav.sub('manage')} className="h-bright-dark" style={{ border: 'none', cursor: 'pointer', font: `700 13px/1 ${F}`, color: 'var(--accent)', background: '#fff', padding: '12px 18px', borderRadius: 10 }}>Manage subscription</button>
          </div>
        </div>
        <div style={{ flex: '1 1 380px', minWidth: 'min(100%,380px)', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 18, overflow: 'hidden' }}>
            {profileMenu.map((mi, i) => (
              <div key={mi.k} onClick={() => openItem(mi)} className="h-bg" style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '16px 18px', borderBottom: i < profileMenu.length - 1 ? '1px solid var(--border-subtle)' : 'none', cursor: 'pointer' }}>
                <div style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--accent-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><Icon name={mi.icon} size={18} color="var(--accent)" /></div>
                <span style={{ flex: 1, font: `600 15px/1 ${F}`, color: 'var(--text-primary)' }}>{mi.label}</span>
                <span style={{ font: `500 12px/1 ${F}`, color: 'var(--text-tertiary)' }}>{mi.meta}</span>
                <Icon name="chevron-right" size={18} color="var(--text-tertiary)" />
              </div>
            ))}
          </div>
          <button onClick={() => { app.signOut(); nav.home(); }} className="h-bg" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 9, border: '1px solid var(--border)', background: 'var(--card)', cursor: 'pointer', font: `700 14px/1 ${F}`, color: 'var(--live)', padding: 15, borderRadius: 12 }}><Icon name="log-out" size={17} />Log out</button>
        </div>
      </div>
    </div>
  );
}
