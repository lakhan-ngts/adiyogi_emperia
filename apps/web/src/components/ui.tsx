import type { ReactNode } from 'react';
import { Icon } from './Icon';
import { bgOf } from '../data/mock-data';

const F = 'var(--font-system)';

/** Chip in a horizontally scrolling filter row. */
export interface Chip { key: string; label: string; count?: number | string; active: boolean; onPick: () => void; }

export function ChipRow({ chips, showCount = false }: { chips: Chip[]; showCount?: boolean }) {
  return (
    <div className="ae-hscroll" style={{ display: 'flex', gap: 9, overflowX: 'auto', padding: '2px 2px 6px', marginBottom: 22 }}>
      {chips.map((c) =>
        c.active ? (
          <span key={c.key} onClick={c.onPick} style={{ cursor: 'pointer', flex: 'none', height: 38, display: 'inline-flex', alignItems: 'center', gap: 7, padding: '0 17px', borderRadius: 999, background: 'var(--text-primary)', color: 'var(--bg-app)', font: `700 13px/1 ${F}`, whiteSpace: 'nowrap' }}>
            {c.label}
            {showCount && c.count != null && <span className="ae-tnum" style={{ font: `700 10px/1 ${F}`, background: 'rgba(255,255,255,0.25)', padding: '3px 6px', borderRadius: 999 }}>{c.count}</span>}
          </span>
        ) : (
          <span key={c.key} onClick={c.onPick} className="h-accent" style={{ cursor: 'pointer', flex: 'none', height: 38, display: 'inline-flex', alignItems: 'center', gap: 7, padding: '0 16px', borderRadius: 999, background: 'var(--card)', border: '1px solid var(--border)', color: 'var(--text-secondary)', font: `600 13px/1 ${F}`, whiteSpace: 'nowrap' }}>
            {c.label}
            {showCount && c.count != null && <span className="ae-tnum" style={{ font: `700 10px/1 ${F}`, background: 'var(--sunken)', color: 'var(--text-tertiary)', padding: '3px 6px', borderRadius: 999 }}>{c.count}</span>}
          </span>
        ),
      )}
    </div>
  );
}

/** Centered modal with a scrim (support / confirm dialogs). */
export function Modal({ onClose, width = 520, children, zIndex = 95 }: { onClose: () => void; width?: number; children: ReactNode; zIndex?: number }) {
  return (
    <>
      <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex, background: 'rgba(10,10,15,0.5)', backdropFilter: 'blur(3px)', animation: 'ae-fade-up .2s ease' }} />
      <div style={{ position: 'fixed', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', zIndex: zIndex + 1, width: `min(${width}px,calc(100vw - 28px))`, maxHeight: 'calc(100vh - 60px)', background: 'var(--bg-app)', borderRadius: 20, boxShadow: '0 30px 80px rgba(0,0,0,.36)', display: 'flex', flexDirection: 'column', overflow: 'hidden', animation: 'ae-fade-up .22s ease' }}>
        {children}
      </div>
    </>
  );
}

/** Bottom-center toast pill. */
export function Toast({ message }: { message: string }) {
  if (!message) return null;
  return (
    <div style={{ position: 'fixed', left: '50%', bottom: 28, transform: 'translateX(-50%)', zIndex: 80, display: 'flex', alignItems: 'center', gap: 8, background: '#17151F', color: '#fff', font: `600 13px/1 ${F}`, padding: '13px 18px', borderRadius: 12, boxShadow: '0 12px 28px rgba(0,0,0,.28)' }}>
      <Icon name="check" size={15} color="var(--success)" />{message}
    </div>
  );
}

/** Player shell — the media area with scrub bar and controls (§3.2/§3.3).
 *  live=true shows the LIVE badge + viewer count; otherwise a highlight player. */
export function PlayerShell({ bg, live, duration, viewers = '1.2M', progress = live ? 72 : 34 }: { bg: string; live?: boolean; duration?: string; viewers?: string; progress?: number }) {
  return (
    <div style={{ position: 'relative', borderRadius: 16, overflow: 'hidden', background: '#0A0A0F', aspectRatio: '16/9' }}>
      <div style={{ position: 'absolute', inset: 0, opacity: live ? 0.62 : 0.7, backgroundImage: bgOf(bg), backgroundSize: 'cover', backgroundPosition: 'center' }} />
      <div style={{ position: 'absolute', inset: 0, background: live ? 'linear-gradient(180deg,rgba(10,10,15,0.25) 0%,rgba(10,10,15,0) 30%,rgba(10,10,15,0.2) 70%,rgba(10,10,15,0.85) 100%)' : 'linear-gradient(180deg,rgba(10,10,15,0) 55%,rgba(10,10,15,0.85) 100%)' }} />
      {live && (
        <>
          <span style={{ position: 'absolute', left: 14, top: 14, display: 'inline-flex', alignItems: 'center', gap: 5, height: 24, padding: '0 10px', borderRadius: 999, background: 'var(--live)', color: '#fff', font: `800 10px/1 ${F}`, letterSpacing: '.14em' }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#fff', animation: 'ae-pulse 1.1s ease-in-out infinite' }} />LIVE
          </span>
          <span className="ae-tnum" style={{ position: 'absolute', right: 14, top: 14, display: 'inline-flex', alignItems: 'center', gap: 6, font: `700 11px/1 ${F}`, color: '#fff', background: 'rgba(10,10,15,0.6)', padding: '6px 10px', borderRadius: 8 }}><Icon name="eye" size={13} />{viewers}</span>
        </>
      )}
      <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', width: 66, height: 66, borderRadius: '50%', background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(8px)', border: '1.5px solid rgba(255,255,255,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
        <Icon name="play" size={28} color="#fff" />
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '14px 16px' }}>
        <div style={{ height: 4, borderRadius: 999, background: 'rgba(255,255,255,0.28)', marginBottom: 12 }}>
          <div style={{ height: '100%', width: progress + '%', background: live ? 'var(--live)' : 'var(--accent)', borderRadius: 999, position: 'relative' }}>
            <span style={{ position: 'absolute', right: -5, top: '50%', transform: 'translateY(-50%)', width: 11, height: 11, borderRadius: '50%', background: '#fff' }} />
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, color: '#fff' }}>
          <Icon name="play" size={20} style={{ cursor: 'pointer' }} />
          <Icon name="volume-2" size={20} style={{ cursor: 'pointer' }} />
          <span className="ae-tnum" style={{ font: `600 12px/1 ${F}`, color: 'rgba(255,255,255,0.9)' }}>{live ? 'LIVE · 02:41:18' : `1:16 / ${duration || '3:00'}`}</span>
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 16 }}>
            {live && <span style={{ font: `700 11px/1 ${F}`, border: '1px solid rgba(255,255,255,0.4)', padding: '4px 8px', borderRadius: 6, cursor: 'pointer' }}>HD</span>}
            <Icon name="settings" size={20} style={{ cursor: 'pointer' }} />
            <Icon name="maximize" size={20} style={{ cursor: 'pointer' }} />
          </div>
        </div>
      </div>
    </div>
  );
}
