import { Icon } from './Icon';
import { useApp } from '../state/AppContext';
import { useNav } from '../lib/nav';
import { useWidth } from '../lib/useWidth';

const F = 'var(--font-system)';
const LOGO = '/assets/logo/logo-full-dark.png';

/** Home app bar (README §3.1): logo, inline nav pills, search, auth controls. */
export function Header({ active = 'home' }: { active?: string }) {
  const { isDesktop } = useWidth();
  const app = useApp();
  const nav = useNav();

  const navPill = (icon: string, label: string, key: string, onClick: () => void) => {
    const isActive = active === key;
    return (
      <span
        key={key}
        onClick={onClick}
        className={isActive ? undefined : 'h-navpill'}
        style={{
          display: 'inline-flex', alignItems: 'center', gap: 7,
          font: `${isActive ? 700 : 600} 13px/1 ${F}`,
          color: isActive ? 'var(--accent)' : 'var(--text-secondary)',
          background: isActive ? 'var(--accent-soft)' : undefined,
          padding: '9px 14px', borderRadius: 999, cursor: 'pointer',
        }}
      >
        <Icon name={icon} size={16} />{label}
      </span>
    );
  };

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 40, background: 'rgba(247,248,250,0.86)', backdropFilter: 'blur(18px)', borderBottom: '1px solid var(--border-subtle)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%', display: 'flex', alignItems: 'center', gap: 18, padding: '12px clamp(16px,4vw,40px)' }}>
        <img src={LOGO} alt="Adiyogi Emperia" style={{ height: 24, cursor: 'pointer' }} onClick={nav.home} />
        {isDesktop && (
          <nav style={{ display: 'flex', alignItems: 'center', gap: 2, marginLeft: 16 }}>
            {navPill('house', 'Home', 'home', nav.home)}
            {navPill('clapperboard', 'Reels', 'reels', () => nav.reels(0))}
            {navPill('trophy', 'League', 'leagues', () => nav.leaguesBrowse())}
            {navPill('calendar-days', 'Schedule', 'schedule', nav.schedule)}
            {navPill('crown', 'Plans', 'plans', nav.plans)}
          </nav>
        )}
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
          {isDesktop ? (
            <div className="h-strong" onClick={() => app.setSearchOpen(true)} style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 999, padding: '0 14px', height: 38, width: 220, cursor: 'pointer' }}>
              <Icon name="search" size={16} color="var(--text-tertiary)" />
              <span style={{ font: `500 13px/1 ${F}`, color: 'var(--text-tertiary)' }}>Search matches, teams…</span>
            </div>
          ) : (
            <button className="h-bg" onClick={() => app.setSearchOpen(true)} style={{ width: 38, height: 38, borderRadius: '50%', border: '1px solid var(--border)', background: 'var(--card)', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="search" size={18} color="var(--text-secondary)" />
            </button>
          )}
          {app.signedIn ? (
            <SignedInControls />
          ) : (
            <>
              {isDesktop && (
                <button className="h-strong" onClick={nav.login} style={{ border: '1px solid var(--border)', background: 'var(--card)', cursor: 'pointer', font: `700 13px/1 ${F}`, color: 'var(--text-primary)', padding: '10px 16px', borderRadius: 10 }}>Log in</button>
              )}
              <button className="h-bright" onClick={nav.signup} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, border: 'none', cursor: 'pointer', font: `700 13px/1 ${F}`, color: '#fff', background: 'var(--grad-brand)', padding: '10px 16px', borderRadius: 10, boxShadow: '0 4px 12px rgba(255,107,26,.28)' }}>Get started<Icon name="arrow-right" size={15} /></button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

function SignedInControls() {
  const app = useApp();
  const nav = useNav();
  const unread = ['n1', 'n2', 'n3'].filter((id) => !app.readNotifs[id]).length; // Today ids default unread
  return (
    <>
      <button className="h-bg" onClick={() => nav.profileSec('watchlist')} style={{ width: 38, height: 38, borderRadius: '50%', border: '1px solid var(--border)', background: 'var(--card)', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
        <Icon name="bookmark" size={18} color="var(--text-secondary)" />
      </button>
      <button className="h-bg" onClick={() => app.setNotifOpen(!app.notifOpen)} style={{ width: 38, height: 38, borderRadius: '50%', border: '1px solid var(--border)', background: 'var(--card)', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
        <Icon name="bell" size={18} color="var(--text-secondary)" />
        {unread > 0 && (
          <span style={{ position: 'absolute', top: -4, right: -4, minWidth: 17, height: 17, padding: '0 4px', borderRadius: 999, background: 'var(--live)', border: '2px solid var(--bg-app)', display: 'flex', alignItems: 'center', justifyContent: 'center', font: `800 9px/1 ${F}`, color: '#fff' }}>{unread}</span>
        )}
      </button>
      <div onClick={nav.profile} style={{ width: 38, height: 38, borderRadius: '50%', background: 'var(--grad-brand)', color: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', font: `700 13px/1 ${F}`, cursor: 'pointer' }}>AM</div>
    </>
  );
}

/** Sticky Back header used by inner screens (§3.2+). */
export function BackHeader({ title, maxWidth = 1200, backLabel = 'Back', dark = false }: { title?: string; maxWidth?: number; backLabel?: string; dark?: boolean }) {
  const nav = useNav();
  if (dark) {
    // Reels-style dark header handled inline by that page; keep light variant here.
  }
  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 40, background: 'rgba(247,248,250,0.9)', backdropFilter: 'blur(18px)', borderBottom: '1px solid var(--border-subtle)' }}>
      <div style={{ maxWidth, margin: '0 auto', width: '100%', display: 'flex', alignItems: 'center', gap: 14, padding: '12px clamp(16px,4vw,40px)' }}>
        <button className="h-bg" onClick={nav.back} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, border: '1px solid var(--border)', background: 'var(--card)', cursor: 'pointer', font: `700 13px/1 ${F}`, color: 'var(--text-primary)', padding: '9px 14px', borderRadius: 10 }}>
          <Icon name="arrow-left" size={16} />{backLabel}
        </button>
        {title && <div style={{ font: `700 15px/1 ${F}`, color: 'var(--text-primary)' }}>{title}</div>}
        <img src={LOGO} alt="Adiyogi Emperia" style={{ height: 22, marginLeft: 'auto', cursor: 'pointer' }} onClick={nav.home} />
      </div>
    </header>
  );
}
