import { Icon } from './Icon';
import { useNav } from '../lib/nav';
import { useWidth } from '../lib/useWidth';

const F = 'var(--font-system)';

/** Fixed bottom tab bar (mobile only, README §3.1): Home / Reels / League / Plans / Profile. */
export function MobileNav({ active = 'home' }: { active?: string }) {
  const { isMobile } = useWidth();
  const nav = useNav();
  if (!isMobile) return null;

  const tabs: [string, string, string, () => void][] = [
    ['house', 'Home', 'home', nav.home],
    ['clapperboard', 'Reels', 'reels', () => nav.reels(0)],
    ['trophy', 'League', 'leagues', () => nav.leaguesBrowse()],
    ['crown', 'Plans', 'plans', nav.plans],
    ['user-round', 'Profile', 'profile', nav.profile],
  ];

  return (
    <div style={{ position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 35, display: 'flex', justifyContent: 'space-around', alignItems: 'center', height: 62, paddingBottom: 6, background: 'rgba(255,255,255,0.94)', backdropFilter: 'blur(16px)', borderTop: '1px solid var(--border-subtle)' }}>
      {tabs.map(([icon, label, key, onClick]) => {
        const on = active === key;
        return (
          <div key={key} onClick={onClick} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, color: on ? 'var(--accent)' : 'var(--text-tertiary)', cursor: 'pointer' }}>
            <Icon name={icon} size={22} />
            <span style={{ font: `600 10px/1 ${F}` }}>{label}</span>
          </div>
        );
      })}
    </div>
  );
}
