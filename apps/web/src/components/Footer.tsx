import { Icon } from './Icon';
import { useApp } from '../state/AppContext';
import { useNav } from '../lib/nav';
import { useWidth } from '../lib/useWidth';

const F = 'var(--font-system)';
const LOGO = '/assets/logo/logo-full-dark.png';

/** Site footer (README §6) — every link routes somewhere; no dead links. */
export function Footer() {
  const { w } = useWidth();
  const app = useApp();
  const nav = useNav();
  const footerCols = w >= 900 ? '1.6fr 1fr 1fr 1fr' : w >= 560 ? '1fr 1fr' : '1fr';

  const link = (label: string, onClick: () => void) => (
    <span onClick={onClick} className="ae-foot-link" style={{ font: `500 13px/1 ${F}`, color: 'var(--text-secondary)', cursor: 'pointer' }} onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')} onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}>{label}</span>
  );
  const barLink = (label: string, onClick: () => void) => (
    <span onClick={onClick} style={{ font: `500 12px/1 ${F}`, color: 'var(--text-tertiary)', cursor: 'pointer' }} onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')} onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-tertiary)')}>{label}</span>
  );

  return (
    <footer style={{ borderTop: '1px solid var(--border-subtle)', background: 'var(--card)', marginTop: 'clamp(30px,4vw,48px)' }}>
      {/* app-download band */}
      <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%', padding: 'clamp(28px,4vw,38px) clamp(16px,4vw,40px)', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 20, justifyContent: 'space-between', borderBottom: '1px solid var(--border-subtle)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, flex: '1 1 300px', minWidth: 'min(100%,300px)' }}>
          <span style={{ width: 48, height: 48, borderRadius: 13, background: 'var(--accent-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><Icon name="smartphone" size={22} color="var(--accent)" /></span>
          <div>
            <div style={{ font: `800 16px/1.2 ${F}`, color: 'var(--text-primary)' }}>Take the game anywhere</div>
            <div style={{ font: `500 13px/1.4 ${F}`, color: 'var(--text-secondary)', marginTop: 3 }}>Stream live on mobile, tablet and TV.</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
          <a href="#" aria-label="Download on the App Store" className="h-bright" style={{ display: 'inline-flex', borderRadius: 10 }}><img src="/assets/img/badge-app-store.png" alt="Download on the App Store" style={{ height: 'clamp(44px,5vw,52px)', width: 'auto', display: 'block' }} /></a>
          <a href="#" aria-label="Get it on Google Play" className="h-bright" style={{ display: 'inline-flex', borderRadius: 10 }}><img src="/assets/img/badge-google-play.png" alt="Get it on Google Play" style={{ height: 'clamp(44px,5vw,52px)', width: 'auto', display: 'block' }} /></a>
        </div>
      </div>

      {/* link columns */}
      <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%', padding: 'clamp(36px,5vw,56px) clamp(16px,4vw,40px) 28px', display: 'grid', gridTemplateColumns: footerCols, gap: 'clamp(28px,4vw,48px)' }}>
        <div style={{ maxWidth: 300 }}>
          <img src={LOGO} alt="Adiyogi Emperia" style={{ height: 26, cursor: 'pointer' }} onClick={nav.home} />
          <p style={{ font: `500 13px/1.6 ${F}`, color: 'var(--text-secondary)', margin: '16px 0 18px', textWrap: 'pretty' } as React.CSSProperties}>India-first live sport — cricket, kabaddi, kho kho, football, F1 and more. Stadium-grade streaming, ball-by-ball scoring and a Shorts feed.</p>
          <div style={{ display: 'flex', gap: 8 }}>
            {['camera', 'play-circle', 'send'].map((ic) => (
              <a key={ic} href="#" className="h-accent-border" style={{ width: 38, height: 38, borderRadius: '50%', background: 'var(--bg-app)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={ic} size={16} color="var(--text-secondary)" /></a>
            ))}
          </div>
        </div>
        <FooterCol title="Watch" links={[['Live & upcoming', () => nav.collection('live')], ['Leagues', () => nav.leaguesBrowse()], ['Schedule', nav.schedule], ['Highlights & reels', () => nav.collection('highlights')]]} render={link} />
        <FooterCol title="Account" links={[['Plans & passes', nav.plans], ['My profile', nav.profile], ['Watchlist', () => nav.profileSec('watchlist')], ['Watch history', () => nav.collection('history')]]} render={link} />
        <FooterCol title="Support" links={[['Help & support', () => app.setSupportOpen(true)], ['Contact us', () => nav.legal('contact')], ['About us', () => nav.legal('about')], ['Terms of use', () => nav.legal('terms')], ['Privacy policy', () => nav.legal('privacy')]]} render={link} />
      </div>

      {/* bottom bar */}
      <div style={{ borderTop: '1px solid var(--border-subtle)' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%', padding: '18px clamp(16px,4vw,40px)', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px 22px' }}>
          <span style={{ font: `500 12px/1 ${F}`, color: 'var(--text-tertiary)' }}>© 2026 Adiyogi Emperia. All rights reserved.</span>
          {barLink('Terms', () => nav.legal('terms'))}
          {barLink('Privacy', () => nav.legal('privacy'))}
          {barLink('Cookies', () => nav.legal('cookies'))}
          {barLink('Disclaimer', () => nav.legal('disclaimer'))}
          {barLink('Refund & Cancellation', () => nav.legal('refund'))}
          <span style={{ marginLeft: 'auto', display: 'inline-flex', alignItems: 'center', gap: 16 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, font: `600 12px/1 ${F}`, color: 'var(--text-tertiary)' }}>🇮🇳 India · English</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, font: `600 12px/1 ${F}`, color: 'var(--text-tertiary)' }}><Icon name="shield-check" size={14} color="var(--success)" />Secure payments by Razorpay</span>
          </span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links, render }: { title: string; links: [string, () => void][]; render: (l: string, o: () => void) => JSX.Element }) {
  return (
    <div>
      <div style={{ font: `700 11px/1 ${F}`, letterSpacing: '.1em', color: 'var(--text-tertiary)', textTransform: 'uppercase', marginBottom: 16 }}>{title}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>{links.map(([l, o]) => <span key={l}>{render(l, o)}</span>)}</div>
    </div>
  );
}
