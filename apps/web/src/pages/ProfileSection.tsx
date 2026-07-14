import { useState } from 'react';
import { Icon } from '../components/Icon';
import { useApp } from '../state/AppContext';
import { useNav } from '../lib/nav';
import {
  notifPrefsDef, settingTogglesDef, vidQualityOpts, appLangOpts, commLangOpts, tzOpts, faqs, bgOf,
} from '../data/mock-data';

const F = 'var(--font-system)';
const LOGO = '/assets/logo/logo-full-dark.png';

type Sec = 'watchlist' | 'notifications' | 'settings' | 'help';
type SettingsPage = '' | 'video' | 'applang' | 'commlang' | 'tz' | 'devices';

const SEC_TITLE: Record<Sec, string> = { watchlist: 'Watchlist', notifications: 'Notifications', settings: 'Settings', help: 'Help & support' };
const SP_TITLE: Record<Exclude<SettingsPage, ''>, string> = { video: 'Video quality', applang: 'App language', commlang: 'Commentary language', tz: 'Region & time zone', devices: 'Manage devices' };

export function ProfileSection({ sec }: { sec: Sec }) {
  const nav = useNav();
  const [settingsPage, setSettingsPage] = useState<SettingsPage>('');

  const title = sec === 'settings' && settingsPage ? SP_TITLE[settingsPage] : SEC_TITLE[sec];
  const onBack = () => {
    if (sec === 'settings' && settingsPage) setSettingsPage('');
    else nav.back();
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-app)', paddingBottom: 60 }} className="ae-screen">
      <header style={{ position: 'sticky', top: 0, zIndex: 40, background: 'rgba(247,248,250,0.9)', backdropFilter: 'blur(18px)', borderBottom: '1px solid var(--border-subtle)' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', width: '100%', display: 'flex', alignItems: 'center', gap: 14, padding: '12px clamp(16px,4vw,40px)' }}>
          <button className="h-bg" onClick={onBack} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, border: '1px solid var(--border)', background: 'var(--card)', cursor: 'pointer', font: `700 13px/1 ${F}`, color: 'var(--text-primary)', padding: '9px 14px', borderRadius: 10 }}><Icon name="arrow-left" size={16} />Back</button>
          <div style={{ font: `700 15px/1 ${F}`, color: 'var(--text-primary)' }}>{title}</div>
          <img src={LOGO} alt="" style={{ height: 22, marginLeft: 'auto', cursor: 'pointer' }} onClick={nav.home} />
        </div>
      </header>
      <div style={{ maxWidth: 900, margin: '0 auto', width: '100%', padding: 'clamp(20px,3vw,32px) clamp(16px,4vw,40px)' }}>
        {sec === 'watchlist' && <WatchlistView />}
        {sec === 'notifications' && <NotificationsView />}
        {sec === 'settings' && <SettingsView page={settingsPage} openPage={setSettingsPage} />}
        {sec === 'help' && <HelpView />}
      </div>
    </div>
  );
}

/* ---- Watchlist ---- */
function WatchlistView() {
  const app = useApp();
  const nav = useNav();
  const items = Object.values(app.savedMap);
  if (items.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '56px 20px' }}>
        <div style={{ width: 64, height: 64, borderRadius: 18, background: 'var(--sunken)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 18px' }}><Icon name="bookmark" size={28} color="var(--text-tertiary)" /></div>
        <div style={{ font: `700 16px/1.3 ${F}`, color: 'var(--text-primary)' }}>Your Watchlist is empty</div>
        <div style={{ font: `500 13px/1.5 ${F}`, color: 'var(--text-tertiary)', margin: '8px auto 20px', maxWidth: '34ch' }}>Tap the bookmark on any reel, highlight or match to save it here for later.</div>
        <button onClick={nav.home} className="h-bright" style={{ border: 'none', cursor: 'pointer', font: `700 13px/1 ${F}`, color: '#fff', background: 'var(--grad-brand)', padding: '12px 20px', borderRadius: 11 }}>Browse content</button>
      </div>
    );
  }
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(230px,1fr))', gap: 16 }}>
      {items.map((w) => (
        <div key={w.title} className="h-op" style={{ cursor: 'pointer' }}>
          <div onClick={() => nav.video({ title: w.title, meta: w.meta, thumb: w.thumb, duration: w.duration })} style={{ position: 'relative', borderRadius: 12, overflow: 'hidden', aspectRatio: '16/9', background: '#0A0A0F' }}>
            <div style={{ position: 'absolute', inset: 0, opacity: 0.85, backgroundImage: bgOf(w.thumb), backgroundSize: 'cover', backgroundPosition: 'center' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(10,10,15,0) 40%,rgba(10,10,15,0.7) 100%)' }} />
            <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', width: 42, height: 42, borderRadius: '50%', background: 'rgba(255,255,255,0.16)', backdropFilter: 'blur(6px)', border: '1px solid rgba(255,255,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="play" size={19} color="#fff" /></div>
            <span onClick={(e) => { e.stopPropagation(); app.removeSaved(w.title); }} className="ae-remove" style={{ position: 'absolute', right: 8, top: 8, width: 30, height: 30, borderRadius: 8, background: 'rgba(10,10,15,0.7)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><Icon name="bookmark-minus" size={16} color="#fff" /></span>
          </div>
          <div style={{ font: `600 13px/1.35 ${F}`, color: 'var(--text-primary)', margin: '10px 0 3px', textWrap: 'pretty' } as React.CSSProperties}>{w.title}</div>
          <div style={{ font: `500 11px/1 ${F}`, color: 'var(--text-tertiary)' }}>{w.meta}</div>
        </div>
      ))}
    </div>
  );
}

/* ---- Notifications prefs ---- */
function NotificationsView() {
  const app = useApp();
  return (
    <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 18, overflow: 'hidden' }}>
      {notifPrefsDef.map((n, i) => (
        <div key={n.k} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '17px 20px', borderBottom: i < notifPrefsDef.length - 1 ? '1px solid var(--border-subtle)' : 'none' }}>
          <div style={{ flex: 1 }}><div style={{ font: `600 14px/1.2 ${F}`, color: 'var(--text-primary)' }}>{n.label}</div><div style={{ font: `500 12px/1.35 ${F}`, color: 'var(--text-tertiary)', marginTop: 4 }}>{n.desc}</div></div>
          <Toggle on={!!app.settings.notif[n.k]} onToggle={() => app.toggleNotifPref(n.k)} />
        </div>
      ))}
    </div>
  );
}

/* ---- Settings ---- */
function SettingsView({ page, openPage }: { page: SettingsPage; openPage: (p: SettingsPage) => void }) {
  const app = useApp();
  if (page) return <SettingsSub page={page} />;

  const labelFor = (opts: { id: string; label: string }[], val: string) => opts.find((o) => o.id === val)?.label || opts[0].label;

  return (
    <>
      <GroupLabel>Playback</GroupLabel>
      <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 18, overflow: 'hidden', marginBottom: 22 }}>
        <Row icon="monitor-play" label="Video quality" desc="Streaming resolution on this device" value={labelFor(vidQualityOpts, app.settings.vidQuality)} onClick={() => openPage('video')} />
        {settingTogglesDef.map((sr) => (
          <div key={sr.k} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '17px 20px', borderBottom: '1px solid var(--border-subtle)' }}>
            <div style={{ flex: 1 }}><div style={{ font: `600 14px/1.2 ${F}`, color: 'var(--text-primary)' }}>{sr.label}</div><div style={{ font: `500 12px/1.35 ${F}`, color: 'var(--text-tertiary)', marginTop: 4 }}>{sr.desc}</div></div>
            <Toggle on={!!app.settings.setts[sr.k]} onToggle={() => app.toggleSetting(sr.k)} />
          </div>
        ))}
      </div>

      <GroupLabel>Language &amp; region</GroupLabel>
      <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 18, overflow: 'hidden', marginBottom: 22 }}>
        <Row icon="languages" label="App language" desc="Menus and labels" value={labelFor(appLangOpts, app.settings.appLang)} onClick={() => openPage('applang')} />
        <Row icon="mic" label="Commentary language" desc="Default audio for live matches" value={labelFor(commLangOpts, app.settings.commLang)} onClick={() => openPage('commlang')} />
        <Row icon="globe" label="Region & time zone" desc="Fixture times are shown in this zone" value={labelFor(tzOpts, app.settings.tz)} onClick={() => openPage('tz')} last />
      </div>

      <GroupLabel>Account &amp; privacy</GroupLabel>
      <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 18, overflow: 'hidden', marginBottom: 16 }}>
        <Row icon="laptop" label="Manage devices" desc="See where you're signed in" onClick={() => openPage('devices')} />
        <div onClick={() => app.setConfirmClear(true)} className="h-bg" style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '17px 20px', cursor: 'pointer' }}>
          <span style={{ width: 34, height: 34, borderRadius: 9, background: 'rgba(230,57,70,.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><Icon name="trash-2" size={17} color="var(--live)" /></span>
          <div style={{ flex: 1 }}><div style={{ font: `600 14px/1.2 ${F}`, color: 'var(--live)' }}>Clear watch history</div><div style={{ font: `500 12px/1.35 ${F}`, color: 'var(--text-tertiary)', marginTop: 4 }}>Removes your Continue watching list</div></div>
          <Icon name="chevron-right" size={16} color="var(--text-tertiary)" />
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 6px' }}><span style={{ font: `500 12px/1 ${F}`, color: 'var(--text-tertiary)' }}>Adiyogi Emperia for Web</span><span className="ae-tnum" style={{ font: `500 12px/1 ${F}`, color: 'var(--text-tertiary)' }}>Version 2.4.1</span></div>
    </>
  );
}

function SettingsSub({ page }: { page: Exclude<SettingsPage, ''> }) {
  const app = useApp();
  if (page === 'devices') {
    return (
      <>
        <div style={{ font: `500 13px/1.5 ${F}`, color: 'var(--text-secondary)', margin: '0 6px 14px' }}>You're signed in on these devices. Sign out of any you don't recognise.</div>
        <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 18, overflow: 'hidden' }}>
          {app.devices.map((d, i) => (
            <div key={d.id} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '16px 20px', borderBottom: i < app.devices.length - 1 ? '1px solid var(--border-subtle)' : 'none' }}>
              <span style={{ width: 40, height: 40, borderRadius: 11, background: 'var(--sunken)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><Icon name={d.icon} size={19} color="var(--text-secondary)" /></span>
              <div style={{ flex: 1, minWidth: 0 }}><div style={{ font: `600 14px/1.2 ${F}`, color: 'var(--text-primary)' }}>{d.name}</div><div style={{ font: `500 12px/1.35 ${F}`, color: 'var(--text-tertiary)', marginTop: 4 }}>{d.meta}</div></div>
              {d.current ? (
                <span style={{ font: `700 10px/1 ${F}`, letterSpacing: '.06em', color: 'var(--success)', background: 'rgba(22,163,74,.1)', padding: '6px 9px', borderRadius: 7, flex: 'none' }}>ACTIVE</span>
              ) : (
                <button onClick={() => app.signOutDevice(d.id)} className="ae-signout" style={{ border: '1px solid var(--border)', background: 'var(--card)', cursor: 'pointer', font: `700 12px/1 ${F}`, color: 'var(--live)', padding: '8px 12px', borderRadius: 9, flex: 'none' }}>Sign out</button>
              )}
            </div>
          ))}
        </div>
      </>
    );
  }

  const config: Record<string, { opts: { id: string; label: string; desc: string }[]; key: 'vidQuality' | 'appLang' | 'commLang' | 'tz'; note?: string }> = {
    video: { opts: vidQualityOpts, key: 'vidQuality', note: 'Higher quality uses more data. Auto adapts to your connection in real time.' },
    applang: { opts: appLangOpts, key: 'appLang' },
    commlang: { opts: commLangOpts, key: 'commLang' },
    tz: { opts: tzOpts, key: 'tz' },
  };
  const { opts, key, note } = config[page];
  const cur = app.settings[key];

  return (
    <>
      {note && <div style={{ font: `500 13px/1.5 ${F}`, color: 'var(--text-secondary)', margin: '0 6px 14px' }}>{note}</div>}
      <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 18, overflow: 'hidden' }}>
        {opts.map((o, i) => (
          <div key={o.id} onClick={() => app.setSetting(key, o.id)} className="h-bg" style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '16px 20px', borderBottom: i < opts.length - 1 ? '1px solid var(--border-subtle)' : 'none', cursor: 'pointer' }}>
            <div style={{ flex: 1 }}><div style={{ font: `600 ${page === 'applang' || page === 'commlang' ? 15 : 14}px/1.2 ${F}`, color: 'var(--text-primary)' }}>{o.label}</div><div style={{ font: `500 12px/1.35 ${F}`, color: 'var(--text-tertiary)', marginTop: 4 }}>{o.desc}</div></div>
            {cur === o.id ? (
              <span style={{ width: 22, height: 22, borderRadius: '50%', background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><Icon name="check" size={14} color="#fff" /></span>
            ) : (
              <span style={{ width: 22, height: 22, borderRadius: '50%', border: '2px solid var(--border-strong)', flex: 'none' }} />
            )}
          </div>
        ))}
      </div>
    </>
  );
}

/* ---- Help ---- */
function HelpView() {
  const app = useApp();
  const [open, setOpen] = useState(0);
  return (
    <>
      <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 18, overflow: 'hidden', marginBottom: 18 }}>
        {faqs.map((f, i) => (
          <div key={i} style={{ borderBottom: i < faqs.length - 1 ? '1px solid var(--border-subtle)' : 'none' }}>
            <div onClick={() => setOpen(open === i ? -1 : i)} className="h-bg" style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '17px 20px', cursor: 'pointer' }}>
              <span style={{ flex: 1, font: `600 14px/1.35 ${F}`, color: 'var(--text-primary)' }}>{f.q}</span>
              <Icon name={open === i ? 'chevron-up' : 'chevron-down'} size={17} color={open === i ? 'var(--accent)' : 'var(--text-tertiary)'} />
            </div>
            {open === i && <div style={{ padding: '0 20px 18px' }}><p style={{ font: `500 13.5px/1.6 ${F}`, color: 'var(--text-secondary)', margin: 0, textWrap: 'pretty' } as React.CSSProperties}>{f.a}</p></div>}
          </div>
        ))}
      </div>
      <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 18, padding: 22 }}>
        <h3 style={{ font: `700 15px/1 ${F}`, color: 'var(--text-primary)', margin: '0 0 6px' }}>Still need help?</h3>
        <p style={{ font: `500 13px/1.5 ${F}`, color: 'var(--text-secondary)', margin: '0 0 16px' }}>Raise a support ticket and our team will get back to you by email, usually within a few hours (9am–11pm IST).</p>
        <button onClick={() => app.setSupportOpen(true)} className="h-bright" style={{ display: 'inline-flex', alignItems: 'center', gap: 9, border: 'none', cursor: 'pointer', font: `700 14px/1 ${F}`, color: '#fff', background: 'var(--grad-brand)', padding: '13px 20px', borderRadius: 11 }}><Icon name="life-buoy" size={16} />Contact support</button>
      </div>
    </>
  );
}

/* ---- shared bits ---- */
function GroupLabel({ children }: { children: React.ReactNode }) {
  return <div style={{ font: `700 11px/1 ${F}`, letterSpacing: '.1em', color: 'var(--text-tertiary)', textTransform: 'uppercase', margin: '2px 0 10px 6px' }}>{children}</div>;
}
function Row({ icon, label, desc, value, onClick, last }: { icon: string; label: string; desc: string; value?: string; onClick: () => void; last?: boolean }) {
  return (
    <div onClick={onClick} className="h-bg" style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '17px 20px', borderBottom: last ? 'none' : '1px solid var(--border-subtle)', cursor: 'pointer' }}>
      <span style={{ width: 34, height: 34, borderRadius: 9, background: 'var(--sunken)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><Icon name={icon} size={17} color="var(--text-secondary)" /></span>
      <div style={{ flex: 1 }}><div style={{ font: `600 14px/1.2 ${F}`, color: 'var(--text-primary)' }}>{label}</div><div style={{ font: `500 12px/1.35 ${F}`, color: 'var(--text-tertiary)', marginTop: 4 }}>{desc}</div></div>
      {value && <span style={{ font: `600 13px/1 ${F}`, color: 'var(--text-secondary)' }}>{value}</span>}
      <Icon name="chevron-right" size={16} color="var(--text-tertiary)" />
    </div>
  );
}
function Toggle({ on, onToggle }: { on: boolean; onToggle: () => void }) {
  return (
    <div onClick={onToggle} style={{ width: 46, height: 26, borderRadius: 999, background: on ? 'var(--accent)' : 'var(--border-strong)', position: 'relative', cursor: 'pointer', flex: 'none', transition: 'background .2s' }}>
      <span style={{ position: 'absolute', top: 3, left: on ? 23 : 3, width: 20, height: 20, borderRadius: '50%', background: '#fff', boxShadow: '0 1px 3px rgba(0,0,0,.25)', transition: 'left .2s' }} />
    </div>
  );
}
