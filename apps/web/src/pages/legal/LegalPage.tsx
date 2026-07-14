import { Icon } from '../../components/Icon';
import { useApp } from '../../state/AppContext';
import { useNav } from '../../lib/nav';
import { useWidth } from '../../lib/useWidth';
import { legalPages, legalOrder, legalNavLabels, type LegalKey } from '../../data/legal';

const F = 'var(--font-system)';
const LOGO = '/assets/logo/logo-full-dark.png';

/** One reusable component renders any legal/info doc (README §3.13). */
export function LegalPage({ slug }: { slug: LegalKey }) {
  const app = useApp();
  const nav = useNav();
  const { w } = useWidth();
  const doc = legalPages[slug];
  const pageGridCols = w >= 900 ? '224px minmax(0,1fr)' : '1fr';
  const contactCardCols = w >= 720 ? 'repeat(3,minmax(0,1fr))' : '1fr';

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-app)', display: 'flex', flexDirection: 'column' }} className="ae-screen">
      <header style={{ position: 'sticky', top: 0, zIndex: 40, background: 'rgba(247,248,250,0.9)', backdropFilter: 'blur(18px)', borderBottom: '1px solid var(--border-subtle)' }}>
        <div style={{ maxWidth: 1120, margin: '0 auto', width: '100%', display: 'flex', alignItems: 'center', gap: 14, padding: '12px clamp(16px,4vw,40px)' }}>
          <button className="h-bg" onClick={nav.back} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, border: '1px solid var(--border)', background: 'var(--card)', cursor: 'pointer', font: `700 13px/1 ${F}`, color: 'var(--text-primary)', padding: '9px 14px', borderRadius: 10 }}><Icon name="arrow-left" size={16} />Back</button>
          <img src={LOGO} alt="Adiyogi Emperia" style={{ height: 24, marginLeft: 'auto', cursor: 'pointer' }} onClick={nav.home} />
        </div>
      </header>

      <div style={{ flex: 1, maxWidth: 1120, margin: '0 auto', width: '100%', padding: 'clamp(22px,3.5vw,44px) clamp(16px,4vw,40px)', display: 'grid', gridTemplateColumns: pageGridCols, gap: 'clamp(24px,4vw,52px)', alignItems: 'start' }}>
        <aside style={{ position: 'sticky', top: 84 }}>
          <div style={{ font: `700 11px/1 ${F}`, letterSpacing: '.1em', color: 'var(--text-tertiary)', textTransform: 'uppercase', marginBottom: 14 }}>Information</div>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {legalOrder.map((k) => {
              const active = k === slug;
              return active ? (
                <span key={k} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, font: `700 13.5px/1.2 ${F}`, color: 'var(--accent)', background: 'var(--accent-soft)', padding: '11px 13px', borderRadius: 10 }}><Icon name={legalPages[k as LegalKey].icon} size={16} />{legalNavLabels[k]}</span>
              ) : (
                <span key={k} onClick={() => nav.legal(k)} className="h-navpill" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, font: `600 13.5px/1.2 ${F}`, color: 'var(--text-secondary)', padding: '11px 13px', borderRadius: 10, cursor: 'pointer' }}><Icon name={legalPages[k as LegalKey].icon} size={16} />{legalNavLabels[k]}</span>
              );
            })}
          </nav>
        </aside>

        <article style={{ minWidth: 0, maxWidth: 760 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, font: `700 11px/1 ${F}`, letterSpacing: '.12em', color: 'var(--accent)', textTransform: 'uppercase', background: 'var(--accent-soft)', padding: '7px 12px', borderRadius: 999, marginBottom: 16 }}><Icon name={doc.icon} size={14} />Legal &amp; info</div>
          <h1 style={{ font: `800 clamp(1.9rem,4vw,2.7rem)/1.05 var(--font-display)`, letterSpacing: '.01em', color: 'var(--text-primary)', margin: 0, textTransform: 'uppercase' }}>{doc.title}</h1>
          <div style={{ font: `500 12.5px/1 ${F}`, color: 'var(--text-tertiary)', marginTop: 12 }}>Last updated: {doc.updated}</div>
          <p style={{ font: `500 clamp(15px,1.6vw,16.5px)/1.65 ${F}`, color: 'var(--text-secondary)', margin: '22px 0 0', textWrap: 'pretty' } as React.CSSProperties}>{doc.intro}</p>

          {doc.isContact && (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: contactCardCols, gap: 14, marginTop: 26 }}>
                <ContactCard icon="mail" title="Email us" value="support@adiyogiemperia.com" />
                <ContactCard icon="phone" title="Call us" value="1800-123-4567 (toll free)" tnum />
                <ContactCard icon="map-pin" title="Registered office" value="6th Floor, Cyber Greens, DLF Phase 3, Gurugram, Haryana 122002" />
              </div>
              <button onClick={() => app.setSupportOpen(true)} className="h-bright" style={{ display: 'inline-flex', alignItems: 'center', gap: 9, border: 'none', cursor: 'pointer', font: `700 14px/1 ${F}`, color: '#fff', background: 'var(--grad-brand)', padding: '13px 20px', borderRadius: 11, marginTop: 20, boxShadow: '0 4px 12px rgba(255,107,26,.28)' }}><Icon name="life-buoy" size={16} />Raise a support ticket</button>
            </>
          )}

          <div style={{ marginTop: 8 }}>
            {doc.sections.map((s, i) => (
              <div key={i}>
                <h2 style={{ font: `800 clamp(1.15rem,2vw,1.4rem)/1.2 var(--font-display)`, color: 'var(--text-primary)', margin: '30px 0 0', letterSpacing: '.01em' }}>{s.h}</h2>
                {s.body.map((p, j) => <p key={j} style={{ font: `500 15px/1.7 ${F}`, color: 'var(--text-secondary)', margin: '12px 0 0', textWrap: 'pretty' } as React.CSSProperties}>{p}</p>)}
                {s.hasBullets && (
                  <ul style={{ margin: '12px 0 0', paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {s.bullets.map((b, j) => <li key={j} style={{ font: `500 15px/1.6 ${F}`, color: 'var(--text-secondary)', textWrap: 'pretty' } as React.CSSProperties}>{b}</li>)}
                  </ul>
                )}
              </div>
            ))}
          </div>
          <div style={{ marginTop: 36, paddingTop: 22, borderTop: '1px solid var(--border-subtle)', font: `500 13px/1.6 ${F}`, color: 'var(--text-tertiary)' }}>Questions about this page? <span onClick={() => nav.legal('contact')} style={{ color: 'var(--accent)', cursor: 'pointer', fontWeight: 700 }}>Contact us</span> — we're happy to help.</div>
        </article>
      </div>

      {/* slim footer */}
      <div style={{ borderTop: '1px solid var(--border-subtle)', background: 'var(--card)' }}>
        <div style={{ maxWidth: 1120, margin: '0 auto', width: '100%', padding: '18px clamp(16px,4vw,40px)', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px 22px' }}>
          <span style={{ font: `500 12px/1 ${F}`, color: 'var(--text-tertiary)' }}>© 2026 Adiyogi Emperia. All rights reserved.</span>
          <FootLink label="Terms" onClick={() => nav.legal('terms')} />
          <FootLink label="Privacy" onClick={() => nav.legal('privacy')} />
          <FootLink label="Cookies" onClick={() => nav.legal('cookies')} />
          <span onClick={nav.home} style={{ marginLeft: 'auto', font: `600 12px/1 ${F}`, color: 'var(--accent)', cursor: 'pointer' }}>Back to home</span>
        </div>
      </div>
    </div>
  );
}

function ContactCard({ icon, title, value, tnum }: { icon: string; title: string; value: string; tnum?: boolean }) {
  return (
    <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 14, padding: 18 }}>
      <span style={{ width: 38, height: 38, borderRadius: 10, background: 'var(--accent-soft)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}><Icon name={icon} size={18} color="var(--accent)" /></span>
      <div style={{ font: `700 14px/1.2 ${F}`, color: 'var(--text-primary)', marginTop: 12 }}>{title}</div>
      <div className={tnum ? 'ae-tnum' : undefined} style={{ font: `500 13px/1.5 ${F}`, color: 'var(--text-secondary)', marginTop: 4 }}>{value}</div>
    </div>
  );
}
function FootLink({ label, onClick }: { label: string; onClick: () => void }) {
  return <span onClick={onClick} style={{ font: `500 12px/1 ${F}`, color: 'var(--text-tertiary)', cursor: 'pointer' }} onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')} onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-tertiary)')}>{label}</span>;
}
