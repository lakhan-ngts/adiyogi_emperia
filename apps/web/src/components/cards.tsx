import type { ReactNode } from 'react';
import { Icon } from './Icon';
import { bgOf } from '../data/mock-data';

/* Reusable content cards used across the home rails and grids (§3.1). */

const F = 'var(--font-system)';

/** Section header: title + optional "See all" link. */
export function RailHeader({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  return (
    <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 12, marginBottom: 14 }}>
      <h2 style={{ font: `800 clamp(1.15rem,2vw,1.4rem)/1 var(--font-display)`, color: 'var(--text-primary)', margin: 0, textTransform: 'uppercase', letterSpacing: '.02em' }}>{title}</h2>
      {action && (
        <span className="h-underline" onClick={onAction} style={{ font: `700 12px/1 ${F}`, color: 'var(--accent)', cursor: 'pointer' }}>{action}</span>
      )}
    </div>
  );
}

/** Horizontal scrolling rail wrapper. */
export function Rail({ title, action, onAction, gap = 14, children }: { title?: string; action?: string; onAction?: () => void; gap?: number; children: ReactNode }) {
  return (
    <div>
      {title && <RailHeader title={title} action={action} onAction={onAction} />}
      <div className="ae-hscroll" style={{ display: 'flex', gap, overflowX: 'auto', padding: '2px 2px 8px' }}>
        {children}
      </div>
    </div>
  );
}

/** 16:9 video/highlight card with play button, duration, optional PRO badge. */
export function MediaCard({
  thumb, title, meta, duration, premium, onClick, basis = 'clamp(230px,62vw,280px)', fixed = true,
}: {
  thumb: string; title: string; meta?: string; duration?: string; premium?: boolean; onClick?: () => void; basis?: string; fixed?: boolean;
}) {
  return (
<<<<<<< HEAD
    <div className="h-op" onClick={onClick} style={{ flex: fixed ? `0 0 ${basis}` : undefined, cursor: 'pointer', minWidth: 0 }}>
=======
    <div className="h-op" onClick={onClick} style={{ flex: fixed ? `0 0 ${basis}` : undefined, cursor: 'pointer' }}>
>>>>>>> d60a72a979a6c5da0874e8b144479f4238e92233
      <div style={{ position: 'relative', borderRadius: 12, overflow: 'hidden', aspectRatio: '16/9', background: '#0A0A0F' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.85, backgroundImage: bgOf(thumb), backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(10,10,15,0) 45%,rgba(10,10,15,0.7))' }} />
        <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', width: 42, height: 42, borderRadius: '50%', background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(6px)', border: '1px solid rgba(255,255,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="play" size={19} color="#fff" />
        </div>
        {duration && <span className="ae-tnum" style={{ position: 'absolute', right: 8, bottom: 8, font: `700 10px/1 ${F}`, color: '#fff', background: 'rgba(10,10,15,0.75)', padding: '4px 7px', borderRadius: 6 }}>{duration}</span>}
        {premium && (
          <span style={{ position: 'absolute', left: 8, top: 8, display: 'inline-flex', alignItems: 'center', gap: 4, font: `800 9px/1 ${F}`, letterSpacing: '.1em', color: '#1A1206', background: 'var(--grad-premium)', padding: '5px 8px', borderRadius: 6 }}>
            <Icon name="crown" size={11} />PRO
          </span>
        )}
      </div>
      {title && <div style={{ font: `600 13px/1.35 ${F}`, color: 'var(--text-primary)', margin: '9px 0 3px', textWrap: 'pretty' } as React.CSSProperties}>{title}</div>}
      {meta && <div className="ae-tnum" style={{ font: `500 11px/1 ${F}`, color: 'var(--text-tertiary)' }}>{meta}</div>}
    </div>
  );
}

/** 9:16 reel poster card (trending reels rail). */
export function ReelPoster({ thumb, title, views, onClick }: { thumb: string; title: string; views: string; onClick?: () => void }) {
  return (
<<<<<<< HEAD
    <div className="h-op" onClick={onClick} style={{ flex: '0 0 clamp(130px,34vw,150px)', cursor: 'pointer', minWidth: 0 }}>
=======
    <div className="h-op" onClick={onClick} style={{ flex: '0 0 clamp(130px,34vw,150px)', cursor: 'pointer' }}>
>>>>>>> d60a72a979a6c5da0874e8b144479f4238e92233
      <div style={{ position: 'relative', borderRadius: 12, overflow: 'hidden', aspectRatio: '9/16', background: '#0A0A0F' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.85, backgroundImage: bgOf(thumb), backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(10,10,15,0) 40%,rgba(10,10,15,0.82) 100%)' }} />
        <div style={{ position: 'absolute', left: 8, right: 8, bottom: 8 }}>
          <div style={{ font: `600 11px/1.3 ${F}`, color: '#fff', textWrap: 'pretty', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' } as React.CSSProperties}>{title}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 6 }}>
            <Icon name="eye" size={12} color="#fff" />
            <span className="ae-tnum" style={{ font: `700 10px/1 ${F}`, color: '#fff' }}>{views}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Top-10 poster with big outlined rank numeral (2:3). */
export function Top10Card({ rank, thumb, onClick }: { rank: number; thumb: string; onClick?: () => void }) {
  return (
<<<<<<< HEAD
    <div className="h-op" onClick={onClick} style={{ flex: 'none', display: 'flex', alignItems: 'flex-end', cursor: 'pointer', paddingLeft: 'clamp(26px,3vw,40px)', minWidth: 0 }}>
=======
    <div className="h-op" onClick={onClick} style={{ flex: 'none', display: 'flex', alignItems: 'flex-end', cursor: 'pointer', paddingLeft: 'clamp(26px,3vw,40px)' }}>
>>>>>>> d60a72a979a6c5da0874e8b144479f4238e92233
      <span style={{ font: `800 clamp(90px,10vw,140px)/0.72 var(--font-display)`, color: 'var(--sunken)', WebkitTextStroke: '2px var(--border-strong)', marginRight: -18, position: 'relative', zIndex: 0, pointerEvents: 'none', userSelect: 'none' } as React.CSSProperties}>{rank}</span>
      <div style={{ position: 'relative', zIndex: 1, width: 'clamp(120px,26vw,150px)', aspectRatio: '2/3', borderRadius: 12, overflow: 'hidden', background: '#0A0A0F', boxShadow: '0 8px 20px rgba(0,0,0,.14)' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: bgOf(thumb), backgroundSize: 'cover', backgroundPosition: 'center' }} />
      </div>
    </div>
  );
}

/** Live match card (home "Live now" rail) — pulsing LIVE badge + score line. */
export function LiveCard({ m, onClick }: { m: { bg?: string; thumb: string; sport: string; league: string; as: string; bs: string; an: string; bn: string; meta: string }; onClick?: () => void }) {
  return (
<<<<<<< HEAD
    <div className="h-op" onClick={onClick} style={{ flex: '0 0 clamp(240px,64vw,290px)', cursor: 'pointer', minWidth: 0 }}>
=======
    <div className="h-op" onClick={onClick} style={{ flex: '0 0 clamp(240px,64vw,290px)', cursor: 'pointer' }}>
>>>>>>> d60a72a979a6c5da0874e8b144479f4238e92233
      <div style={{ position: 'relative', borderRadius: 12, overflow: 'hidden', aspectRatio: '16/9', background: '#0A0A0F' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.9, backgroundImage: bgOf(m.thumb), backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(10,10,15,0) 42%,rgba(10,10,15,0.78))' }} />
        <span style={{ position: 'absolute', left: 10, top: 10, display: 'inline-flex', alignItems: 'center', gap: 5, height: 22, padding: '0 9px', borderRadius: 999, background: 'var(--live)', color: '#fff', font: `800 9px/1 ${F}`, letterSpacing: '.12em' }}>
          <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#fff', animation: 'ae-pulse 1.1s ease-in-out infinite' }} />LIVE
        </span>
        <span style={{ position: 'absolute', right: 10, top: 10, font: `700 9px/1 ${F}`, letterSpacing: '.08em', color: '#fff', background: 'rgba(10,10,15,0.5)', backdropFilter: 'blur(6px)', padding: '5px 8px', borderRadius: 6 }}>{m.sport}</span>
        <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', width: 42, height: 42, borderRadius: '50%', background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(6px)', border: '1px solid rgba(255,255,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="play" size={19} color="#fff" />
        </div>
        <div style={{ position: 'absolute', left: 12, right: 12, bottom: 10 }}>
          <div style={{ font: `700 10px/1 ${F}`, letterSpacing: '.1em', color: 'rgba(255,255,255,0.7)', marginBottom: 5 }}>{m.league}</div>
          <div className="ae-tnum" style={{ font: `700 13px/1.2 ${F}`, color: '#fff', textWrap: 'pretty' } as React.CSSProperties}>{m.as} · {m.bs}</div>
        </div>
      </div>
      <div style={{ font: `600 13px/1.35 ${F}`, color: 'var(--text-primary)', margin: '9px 0 3px', textWrap: 'pretty' } as React.CSSProperties}>{m.an} vs {m.bn}</div>
      <div className="ae-tnum" style={{ font: `500 11px/1 ${F}`, color: 'var(--text-tertiary)' }}>{m.meta}</div>
    </div>
  );
}
