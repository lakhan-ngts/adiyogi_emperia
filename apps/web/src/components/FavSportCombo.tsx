import { useState, useRef, useEffect } from 'react';
import { Icon } from './Icon';
import { useApp } from '../state/AppContext';
import { allSports } from '../data/mock-data';

const F = 'var(--font-system)';

/** Favourite-sports multi-select combobox with search + "Others" free-text
 *  (README §4). Closes on outside click. Used on sign-up and edit-profile. */
export function FavSportCombo() {
  const app = useApp();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [otherOpen, setOtherOpen] = useState(false);
  const [otherText, setOtherText] = useState('');
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
        setOtherOpen(false);
      }
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open]);

  const fsq = q.trim().toLowerCase();
  const list = allSports.filter((s) => !fsq || s.name.toLowerCase().includes(fsq));
  const chips = app.favSports.map((n) => allSports.find((x) => x.name === n) || { name: n, icon: 'circle-dot', leagues: 0 });

  const addOther = () => {
    const t = otherText.trim();
    if (!t) return;
    if (!app.favSports.some((n) => n.toLowerCase() === t.toLowerCase())) app.toggleFavSport(t);
    setOtherText('');
    setOtherOpen(false);
  };

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <div onClick={() => setOpen((v) => !v)} className="h-strong" style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', background: 'var(--bg-app)', border: '1px solid var(--border)', borderRadius: 12, padding: '9px 12px', minHeight: 52, cursor: 'pointer' }}>
        {chips.length > 0 ? (
          chips.map((c) => (
            <span key={c.name} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, height: 32, padding: '0 6px 0 11px', borderRadius: 999, background: 'var(--accent-soft)', border: '1px solid var(--accent)', color: 'var(--accent)', font: `700 12px/1 ${F}` }}>
              <Icon name={c.icon} size={13} />{c.name}
              <span onClick={(e) => { e.stopPropagation(); app.toggleFavSport(c.name); }} className="ae-chip-x" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 19, height: 19, borderRadius: '50%', background: 'rgba(255,107,26,.16)', cursor: 'pointer' }}><Icon name="x" size={11} /></span>
            </span>
          ))
        ) : (
          <span style={{ font: `500 14px/1 ${F}`, color: 'var(--text-tertiary)', flex: 1 }}>Select your favourite sports…</span>
        )}
        <Icon name="chevron-down" size={18} color="var(--text-tertiary)" style={{ marginLeft: 'auto' }} />
      </div>

      {open && (
        <div style={{ position: 'absolute', left: 0, right: 0, zIndex: 30, background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 14, boxShadow: '0 20px 50px rgba(0,0,0,.22)', overflow: 'hidden', animation: 'ae-fade-up .18s ease', top: 'calc(100% + 6px)' }}>
          <div style={{ padding: '12px 12px 10px', borderBottom: '1px solid var(--border-subtle)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 9, background: 'var(--bg-app)', border: '1px solid var(--border)', borderRadius: 10, padding: '0 12px', height: 40 }}>
              <Icon name="search" size={16} color="var(--text-tertiary)" />
              <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search sports…" style={{ flex: 1, minWidth: 0, border: 'none', outline: 'none', background: 'transparent', font: `600 14px/1 ${F}`, color: 'var(--text-primary)' }} />
            </div>
          </div>
          <div style={{ maxHeight: 'min(264px,42vh)', overflowY: 'auto', padding: 6 }}>
            {list.length === 0 && <div style={{ textAlign: 'center', padding: '22px 20px 8px' }}><div style={{ font: `600 13px/1.4 ${F}`, color: 'var(--text-tertiary)' }}>No sports match “{q}”. Try “Others” below.</div></div>}
            {list.map((s) => {
              const sel = app.favSports.indexOf(s.name) > -1;
              return (
                <div key={s.name} onClick={(e) => { e.stopPropagation(); app.toggleFavSport(s.name); }} className="h-bg" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '9px 10px', borderRadius: 10, cursor: 'pointer' }}>
                  <span style={{ width: 20, height: 20, borderRadius: 6, border: `1.5px solid ${sel ? 'var(--accent)' : 'var(--border-strong)'}`, background: sel ? 'var(--accent)' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>{sel && <Icon name="check" size={13} color="#fff" />}</span>
                  <Icon name={s.icon} size={17} color="var(--text-secondary)" />
                  <span style={{ flex: 1, minWidth: 0, font: `600 14px/1.2 ${F}`, color: 'var(--text-primary)' }}>{s.name}</span>
                  <span style={{ font: `600 11px/1 ${F}`, color: 'var(--text-tertiary)' }}>{s.leagues}</span>
                </div>
              );
            })}
            <div style={{ height: 1, background: 'var(--border-subtle)', margin: '6px 4px' }} />
            <div onClick={(e) => { e.stopPropagation(); setOtherOpen((v) => !v); setOtherText(''); }} className="h-bg" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '9px 10px', borderRadius: 10, cursor: 'pointer' }}>
              <span style={{ width: 20, height: 20, borderRadius: 6, background: 'var(--sunken)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><Icon name="plus" size={14} color="var(--text-secondary)" /></span>
              <span style={{ flex: 1, minWidth: 0, font: `600 14px/1.2 ${F}`, color: 'var(--text-primary)' }}>Others</span>
              <span style={{ font: `500 11px/1.2 ${F}`, color: 'var(--text-tertiary)' }}>Not listed? Add your own</span>
            </div>
            {otherOpen && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '4px 10px 10px' }} onClick={(e) => e.stopPropagation()}>
                <input autoFocus value={otherText} onChange={(e) => setOtherText(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addOther(); } }} placeholder="e.g. Squash, Snooker…" style={{ flex: 1, minWidth: 0, border: '1px solid var(--border)', outline: 'none', background: 'var(--bg-app)', borderRadius: 10, padding: '0 12px', height: 40, font: `600 14px/1 ${F}`, color: 'var(--text-primary)' }} />
                <button onClick={addOther} style={{ flex: 'none', border: 'none', cursor: 'pointer', font: `700 13px/1 ${F}`, color: '#fff', background: 'var(--grad-brand)', padding: '0 16px', height: 40, borderRadius: 10 }}>Add</button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
