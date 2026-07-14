import { useState, useMemo } from 'react';
import { Icon } from './Icon';
import { Modal } from './ui';
import { useApp } from '../state/AppContext';
import { useNav } from '../lib/nav';
import {
  liveMatches, upcoming, leaguesAll, standings, homeSports, leaguesAll as _l,
  recentSearches, trendingSearches, notifsRaw, notifInitRead, ticketCats, USER,
} from '../data/mock-data';

const F = 'var(--font-system)';

/** All global overlays, rendered once at the app root and driven by AppContext. */
export function Overlays() {
  const app = useApp();
  return (
    <>
      {app.searchOpen && <SearchOverlay />}
      {app.notifOpen && <NotifPanel />}
      {app.sportPickerOpen && <SportPicker />}
      {app.supportOpen && <SupportModal />}
      {app.confirmClear && <ConfirmClear />}
    </>
  );
}

/* ---------------- Global search (§4) ---------------- */
function SearchOverlay() {
  const app = useApp();
  const nav = useNav();
  const [q, setQ] = useState('');

  const index = useMemo(() => {
    return [
      ...liveMatches.map((m) => ({ type: 'Match', icon: 'radio', title: m.an + ' vs ' + m.bn, sub: m.league + ' · LIVE', go: () => nav.match(m) })),
      ...upcoming.map((u) => ({ type: 'Match', icon: 'calendar', title: u.an + ' vs ' + u.bn, sub: u.league + ' · ' + u.meta, go: () => nav.leaguesBrowse() })),
      ...leaguesAll.map((L) => ({ type: 'League', icon: 'trophy', title: L.name, sub: L.sport + ' · ' + L.dates, c: L.c, code: L.code, go: () => nav.league(L) })),
      ...standings.map((t) => ({ type: 'Team', icon: 'shield-half', title: t.name, sub: 'Cricket · ' + t.code, code: t.code, go: () => nav.leaguesBrowse() })),
    ];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const close = () => app.setSearchOpen(false);
  const sq = q.trim().toLowerCase();
  const matched = sq ? index.filter((i) => i.title.toLowerCase().includes(sq) || i.sub.toLowerCase().includes(sq)) : [];
  const resMatches = matched.filter((i) => i.type === 'Match');
  const resLeagues = matched.filter((i) => i.type === 'League');
  const resTeams = matched.filter((i) => i.type === 'Team');
  const openItem = (fn: () => void) => () => { close(); fn(); };

  const Section = ({ title, items }: { title: string; items: typeof matched }) => (
    <>
      <div style={{ font: `700 11px/1 ${F}`, letterSpacing: '.1em', color: 'var(--text-tertiary)', textTransform: 'uppercase', marginBottom: 10 }}>{title}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginBottom: 22 }}>
        {items.map((r, i) => (
          <div key={i} onClick={openItem(r.go)} className="ae-searchrow" style={{ display: 'flex', alignItems: 'center', gap: 13, padding: '11px 12px', borderRadius: 12, cursor: 'pointer' }} onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--card)')} onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}>
            <span style={{ width: 40, height: 40, borderRadius: 11, background: (r as { c?: string }).c || 'var(--sunken)', border: (r as { c?: string }).c ? 'none' : '1px solid var(--border)', color: (r as { c?: string }).c ? '#fff' : 'var(--text-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', font: `800 11px/1 var(--font-display)`, flex: 'none' }}>
              {(r as { code?: string }).code && (r.type !== 'Match') ? (r as { code?: string }).code : <Icon name={r.icon} size={18} color={(r as { c?: string }).c ? '#fff' : 'var(--text-secondary)'} />}
            </span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ font: `700 14px/1.2 ${F}`, color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.title}</div>
              <div style={{ font: `500 12px/1 ${F}`, color: 'var(--text-tertiary)', marginTop: 4 }}>{r.sub}</div>
            </div>
            <Icon name="arrow-up-right" size={16} color="var(--text-tertiary)" />
          </div>
        ))}
      </div>
    </>
  );

  return (
    <>
      <div onClick={close} style={{ position: 'fixed', inset: 0, zIndex: 90, background: 'rgba(10,10,15,0.42)', backdropFilter: 'blur(3px)', animation: 'ae-fade-up .2s ease' }} />
      <div style={{ position: 'fixed', left: '50%', top: 74, transform: 'translateX(-50%)', zIndex: 91, width: 'min(680px,calc(100vw - 28px))', maxHeight: 'calc(100vh - 100px)', background: 'var(--bg-app)', borderRadius: 20, boxShadow: '0 30px 80px rgba(0,0,0,.32)', display: 'flex', flexDirection: 'column', overflow: 'hidden', animation: 'ae-fade-up .25s ease' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '16px clamp(16px,3vw,22px)', borderBottom: '1px solid var(--border-subtle)', background: 'var(--card)' }}>
          <Icon name="search" size={20} color="var(--text-tertiary)" />
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search matches, teams, leagues…" style={{ flex: 1, minWidth: 0, border: 'none', outline: 'none', background: 'transparent', font: `600 16px/1.2 ${F}`, color: 'var(--text-primary)' }} />
          {sq && <button onClick={() => setQ('')} style={{ width: 30, height: 30, borderRadius: '50%', border: 'none', background: 'var(--sunken)', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><Icon name="x" size={15} color="var(--text-secondary)" /></button>}
          <button onClick={close} className="h-bg" style={{ border: '1px solid var(--border)', background: 'var(--card)', cursor: 'pointer', font: `700 12px/1 ${F}`, color: 'var(--text-secondary)', padding: '8px 12px', borderRadius: 9, flex: 'none' }}>Esc</button>
        </div>
        <div style={{ overflowY: 'auto', padding: 'clamp(16px,3vw,22px)' }}>
          {!sq && (
            <div>
              <div style={{ font: `700 11px/1 ${F}`, letterSpacing: '.1em', color: 'var(--text-tertiary)', textTransform: 'uppercase', marginBottom: 12 }}>Recent</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 9, marginBottom: 26 }}>
                {recentSearches.map((t) => (
                  <span key={t} onClick={() => setQ(t)} className="h-strong" style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 999, padding: '9px 14px', font: `600 13px/1 ${F}`, color: 'var(--text-secondary)', cursor: 'pointer' }}><Icon name="clock" size={13} color="var(--text-tertiary)" />{t}</span>
                ))}
              </div>
              <div style={{ font: `700 11px/1 ${F}`, letterSpacing: '.1em', color: 'var(--text-tertiary)', textTransform: 'uppercase', marginBottom: 12 }}>Trending now</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 9 }}>
                {trendingSearches.map((t) => (
                  <span key={t} onClick={() => setQ(t)} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: 'var(--accent-soft)', borderRadius: 999, padding: '9px 14px', font: `700 13px/1 ${F}`, color: 'var(--accent)', cursor: 'pointer' }}><Icon name="trending-up" size={13} />{t}</span>
                ))}
              </div>
            </div>
          )}
          {sq && matched.length === 0 && (
            <div style={{ textAlign: 'center', padding: '48px 20px' }}>
              <div style={{ width: 56, height: 56, borderRadius: 16, background: 'var(--sunken)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}><Icon name="search-x" size={24} color="var(--text-tertiary)" /></div>
              <div style={{ font: `700 15px/1.3 ${F}`, color: 'var(--text-primary)' }}>No results for “{q}”</div>
              <div style={{ font: `500 13px/1.5 ${F}`, color: 'var(--text-tertiary)', marginTop: 6 }}>Try a team, match or league name.</div>
            </div>
          )}
          {resMatches.length > 0 && <Section title="Matches" items={resMatches} />}
          {resLeagues.length > 0 && <Section title="Leagues & tournaments" items={resLeagues} />}
          {resTeams.length > 0 && <Section title="Teams" items={resTeams} />}
        </div>
      </div>
    </>
  );
}

/* ---------------- Notifications dropdown (§4) ---------------- */
function NotifPanel() {
  const app = useApp();
  const nav = useNav();
  const close = () => app.setNotifOpen(false);
  const notifs = notifsRaw.map((n) => {
    const read = !!app.readNotifs[n.id] || !!notifInitRead[n.id];
    return { ...n, read, unread: !read };
  });
  const today = notifs.filter((n) => n.group === 'Today');
  const earlier = notifs.filter((n) => n.group === 'Earlier');
  const hasUnread = notifs.some((n) => n.unread);

  const openTarget = (t: (typeof notifsRaw)[number]['target'], id: string) => () => {
    app.markNotifRead(id);
    close();
    if (t.view === 'match') nav.match(t.match);
    else if (t.view === 'reels') nav.reels(t.index);
    else if (t.view === 'plans') nav.plans();
    else nav.leaguesBrowse();
  };

  const Row = ({ n }: { n: (typeof notifs)[number] }) => (
    <div onClick={openTarget(n.target, n.id)} className="h-bg" style={{ display: 'flex', alignItems: 'flex-start', gap: 12, padding: '12px 18px', cursor: 'pointer', background: n.read ? 'transparent' : 'var(--accent-soft)' }}>
      <span style={{ width: 40, height: 40, borderRadius: 11, background: n.tint, display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><Icon name={n.icon} size={18} color={n.color} /></span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ font: `700 13.5px/1.3 ${F}`, color: 'var(--text-primary)', textWrap: 'pretty' } as React.CSSProperties}>{n.title}</div>
        <div style={{ font: `500 12px/1.4 ${F}`, color: 'var(--text-tertiary)', marginTop: 3 }}>{n.body}</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6, flex: 'none' }}>
        <span className="ae-tnum" style={{ font: `600 10px/1 ${F}`, color: 'var(--text-tertiary)' }}>{n.time}</span>
        {n.unread && <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent)' }} />}
      </div>
    </div>
  );

  return (
    <>
      <div onClick={close} style={{ position: 'fixed', inset: 0, zIndex: 90, animation: 'ae-fade-up .15s ease' }} />
      <div style={{ position: 'fixed', right: 'clamp(12px,4vw,40px)', top: 62, zIndex: 91, width: 'min(384px,calc(100vw - 24px))', maxHeight: 'calc(100vh - 84px)', background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 18, boxShadow: '0 26px 64px rgba(0,0,0,.3)', display: 'flex', flexDirection: 'column', overflow: 'hidden', animation: 'ae-fade-up .2s ease' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: '16px 18px', borderBottom: '1px solid var(--border-subtle)' }}>
          <div style={{ font: `800 16px/1 ${F}`, color: 'var(--text-primary)' }}>Notifications</div>
          {hasUnread && <span onClick={() => app.markAllNotifsRead(notifsRaw.map((n) => n.id))} style={{ display: 'inline-flex', alignItems: 'center', gap: 5, font: `700 12px/1 ${F}`, color: 'var(--accent)', cursor: 'pointer' }}><Icon name="check-check" size={14} />Mark all read</span>}
        </div>
        <div style={{ overflowY: 'auto', flex: 1 }}>
          <div style={{ font: `700 10px/1 ${F}`, letterSpacing: '.1em', color: 'var(--text-tertiary)', textTransform: 'uppercase', padding: '14px 18px 8px' }}>Today</div>
          {today.map((n) => <Row key={n.id} n={n} />)}
          <div style={{ font: `700 10px/1 ${F}`, letterSpacing: '.1em', color: 'var(--text-tertiary)', textTransform: 'uppercase', padding: '16px 18px 8px', borderTop: '1px solid var(--border-subtle)' }}>Earlier</div>
          {earlier.map((n) => <Row key={n.id} n={n} />)}
        </div>
        <div onClick={() => { close(); nav.profileSec('notifications'); }} className="h-navpill" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: 14, borderTop: '1px solid var(--border-subtle)', cursor: 'pointer', font: `700 13px/1 ${F}`, color: 'var(--text-secondary)' }}><Icon name="settings" size={15} />Notification settings</div>
      </div>
    </>
  );
}

/* ---------------- Browse-all-sports picker (§4) ---------------- */
function SportPicker() {
  const app = useApp();
  const nav = useNav();
  const [q, setQ] = useState('');
  const close = () => app.setSportPickerOpen(false);
  const sq = q.trim().toLowerCase();
  const list = homeSports
    .map((s) => ({ ...s, count: _l.filter((l) => l.sport === s.name).length }))
    .filter((s) => !sq || s.name.toLowerCase().includes(sq));

  return (
    <>
      <div onClick={close} style={{ position: 'fixed', inset: 0, zIndex: 90, background: 'rgba(10,10,15,0.42)', backdropFilter: 'blur(3px)', animation: 'ae-fade-up .2s ease' }} />
      <div style={{ position: 'fixed', left: '50%', top: 74, transform: 'translateX(-50%)', zIndex: 91, width: 'min(480px,calc(100vw - 28px))', maxHeight: 'calc(100vh - 100px)', background: 'var(--bg-app)', borderRadius: 20, boxShadow: '0 30px 80px rgba(0,0,0,.32)', display: 'flex', flexDirection: 'column', overflow: 'hidden', animation: 'ae-fade-up .25s ease' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: '16px 18px', borderBottom: '1px solid var(--border-subtle)' }}>
          <div style={{ font: `800 16px/1 ${F}`, color: 'var(--text-primary)' }}>Browse all sports</div>
          <button onClick={close} style={{ width: 30, height: 30, borderRadius: '50%', border: 'none', background: 'var(--sunken)', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="x" size={16} color="var(--text-secondary)" /></button>
        </div>
        <div style={{ padding: '14px 18px', borderBottom: '1px solid var(--border-subtle)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 11, padding: '0 13px', height: 42 }}>
            <Icon name="search" size={17} color="var(--text-tertiary)" />
            <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search sports…" style={{ flex: 1, minWidth: 0, border: 'none', outline: 'none', background: 'transparent', font: `600 14px/1 ${F}`, color: 'var(--text-primary)' }} />
          </div>
        </div>
        <div style={{ overflowY: 'auto', padding: 8 }}>
          {list.length === 0 && <div style={{ textAlign: 'center', padding: '40px 20px' }}><div style={{ font: `600 14px/1.4 ${F}`, color: 'var(--text-tertiary)' }}>No sports match “{q}”.</div></div>}
          {list.map((s) => (
            <div key={s.name} onClick={() => { close(); nav.leaguesBrowse(s.name); }} className="ae-searchrow" style={{ display: 'flex', alignItems: 'center', gap: 13, padding: '11px 12px', borderRadius: 12, cursor: 'pointer' }} onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--card)')} onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}>
              <span style={{ width: 40, height: 40, borderRadius: 11, background: 'var(--sunken)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><Icon name={s.icon} size={19} color="var(--accent)" /></span>
              <span style={{ flex: 1, minWidth: 0, font: `700 14px/1.2 ${F}`, color: 'var(--text-primary)' }}>{s.name}</span>
              <span style={{ font: `600 12px/1 ${F}`, color: 'var(--text-tertiary)' }}>{s.count} leagues</span>
              <Icon name="chevron-right" size={16} color="var(--text-tertiary)" />
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

/* ---------------- Support ticket modal (§4) ---------------- */
function SupportModal() {
  const app = useApp();
  const [ticket, setTicket] = useState({ name: USER.name, email: USER.email, category: 'Playback', subject: '', message: '' });
  const [done, setDone] = useState(false);
  const [ticketId, setTicketId] = useState('');
  const close = () => app.setSupportOpen(false);
  const valid = ticket.name.trim() && /@/.test(ticket.email) && ticket.subject.trim() && ticket.message.trim().length > 4;
  const submit = () => {
    if (!valid) return;
    setTicketId('AE-' + Math.floor(100000 + Math.random() * 900000));
    setDone(true);
  };
  const set = (k: keyof typeof ticket) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setTicket((t) => ({ ...t, [k]: e.target.value }));

  return (
    <Modal onClose={close} width={520} zIndex={95}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: '18px 22px', borderBottom: '1px solid var(--border-subtle)', background: 'var(--card)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
          <span style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--accent-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="life-buoy" size={19} color="var(--accent)" /></span>
          <div style={{ font: `800 16px/1 ${F}`, color: 'var(--text-primary)' }}>Contact support</div>
        </div>
        <button onClick={close} style={{ width: 30, height: 30, borderRadius: '50%', border: 'none', background: 'var(--sunken)', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="x" size={16} color="var(--text-secondary)" /></button>
      </div>
      {done ? (
        <div style={{ padding: '40px 26px', textAlign: 'center' }}>
          <div style={{ width: 60, height: 60, borderRadius: 16, background: 'rgba(22,163,74,.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 18px' }}><Icon name="check-check" size={28} color="var(--success)" /></div>
          <div style={{ font: `800 19px/1.25 ${F}`, color: 'var(--text-primary)' }}>Ticket created</div>
          <div style={{ font: `500 13.5px/1.55 ${F}`, color: 'var(--text-secondary)', margin: '10px auto 0', maxWidth: '38ch' }}>We've emailed a confirmation to <b style={{ color: 'var(--text-primary)' }}>{ticket.email}</b>. Our team will reply to this thread shortly.</div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginTop: 18, background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 10, padding: '11px 16px' }}><span style={{ font: `600 12px/1 ${F}`, color: 'var(--text-tertiary)' }}>Ticket ID</span><span className="ae-tnum" style={{ font: `800 13px/1 ${F}`, color: 'var(--accent)' }}>{ticketId}</span></div>
          <button onClick={close} className="h-bright" style={{ display: 'block', width: '100%', marginTop: 24, border: 'none', cursor: 'pointer', font: `700 14px/1 ${F}`, color: '#fff', background: 'var(--grad-brand)', padding: 14, borderRadius: 12 }}>Done</button>
        </div>
      ) : (
        <>
          <div style={{ overflowY: 'auto', padding: '20px 22px' }}>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 16 }}>
              <Field label="Your name" flex><input value={ticket.name} onChange={set('name')} style={inputStyle} /></Field>
              <Field label="Email" flex><input value={ticket.email} onChange={set('email')} type="email" style={inputStyle} /></Field>
            </div>
            <FieldLabel>Category</FieldLabel>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
              {ticketCats.map((c) => (
                ticket.category === c ? (
                  <span key={c} onClick={() => setTicket((t) => ({ ...t, category: c }))} style={{ cursor: 'pointer', height: 34, display: 'inline-flex', alignItems: 'center', padding: '0 14px', borderRadius: 999, background: 'var(--accent-soft)', border: '1.5px solid var(--accent)', color: 'var(--accent)', font: `700 12px/1 ${F}` }}>{c}</span>
                ) : (
                  <span key={c} onClick={() => setTicket((t) => ({ ...t, category: c }))} className="h-strong" style={{ cursor: 'pointer', height: 34, display: 'inline-flex', alignItems: 'center', padding: '0 14px', borderRadius: 999, background: 'var(--card)', border: '1.5px solid var(--border)', color: 'var(--text-secondary)', font: `600 12px/1 ${F}` }}>{c}</span>
                )
              ))}
            </div>
            <FieldLabel>Subject</FieldLabel>
            <input value={ticket.subject} onChange={set('subject')} placeholder="Brief summary of the issue" style={{ ...inputStyle, marginBottom: 16 }} />
            <FieldLabel>Message</FieldLabel>
            <textarea value={ticket.message} onChange={set('message')} placeholder="Tell us what happened, and any match or screen where it occurred…" style={{ width: '100%', boxSizing: 'border-box', border: '1px solid var(--border)', outline: 'none', background: 'var(--card)', borderRadius: 11, padding: '12px 13px', minHeight: 110, resize: 'vertical', font: `500 14px/1.5 ${F}`, color: 'var(--text-primary)' }} />
          </div>
          <div style={{ display: 'flex', gap: 10, padding: '16px 22px', borderTop: '1px solid var(--border-subtle)', background: 'var(--card)' }}>
            <button onClick={close} className="h-bg" style={{ flex: 'none', border: '1px solid var(--border)', background: 'var(--card)', cursor: 'pointer', font: `700 13px/1 ${F}`, color: 'var(--text-primary)', padding: '13px 18px', borderRadius: 11 }}>Cancel</button>
            <button onClick={submit} disabled={!valid} style={{ flex: 1, border: 'none', cursor: valid ? 'pointer' : 'not-allowed', font: `700 13px/1 ${F}`, color: valid ? '#fff' : 'var(--text-tertiary)', background: valid ? 'var(--grad-brand)' : 'var(--sunken)', padding: 13, borderRadius: 11 }}>Submit ticket</button>
          </div>
        </>
      )}
    </Modal>
  );
}

const inputStyle: React.CSSProperties = { width: '100%', boxSizing: 'border-box', border: '1px solid var(--border)', outline: 'none', background: 'var(--card)', borderRadius: 11, padding: '0 13px', height: 46, font: `600 14px/1 ${F}`, color: 'var(--text-primary)' };
function FieldLabel({ children }: { children: React.ReactNode }) {
  return <label style={{ font: `600 11px/1 ${F}`, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '.04em', display: 'block', marginBottom: 7 }}>{children}</label>;
}
function Field({ label, flex, children }: { label: string; flex?: boolean; children: React.ReactNode }) {
  return <div style={flex ? { flex: '1 1 180px', minWidth: 160 } : undefined}><FieldLabel>{label}</FieldLabel>{children}</div>;
}

/* ---------------- Clear-history confirm (§4) ---------------- */
function ConfirmClear() {
  const app = useApp();
  const close = () => app.setConfirmClear(false);
  return (
    <Modal onClose={close} width={400}>
      <div style={{ padding: '26px 24px' }}>
        <div style={{ width: 52, height: 52, borderRadius: 14, background: 'rgba(230,57,70,.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}><Icon name="trash-2" size={24} color="var(--live)" /></div>
        <div style={{ font: `800 18px/1.25 ${F}`, color: 'var(--text-primary)' }}>Clear watch history?</div>
        <div style={{ font: `500 13.5px/1.5 ${F}`, color: 'var(--text-secondary)', marginTop: 8 }}>This removes your Continue watching list and viewing history on all devices. Your Watchlist is not affected.</div>
        <div style={{ display: 'flex', gap: 10, marginTop: 22 }}>
          <button onClick={close} className="h-bg" style={{ flex: 1, border: '1px solid var(--border)', background: 'var(--card)', cursor: 'pointer', font: `700 13px/1 ${F}`, color: 'var(--text-primary)', padding: 13, borderRadius: 11 }}>Cancel</button>
          <button onClick={() => { close(); app.showToast('Watch history cleared'); }} className="h-bright" style={{ flex: 1, border: 'none', cursor: 'pointer', font: `700 13px/1 ${F}`, color: '#fff', background: 'var(--live)', padding: 13, borderRadius: 11 }}>Clear history</button>
        </div>
      </div>
    </Modal>
  );
}
