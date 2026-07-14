import { useRef, useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { useApp } from '../state/AppContext';
import { useNav, shareNow } from '../lib/nav';
import { reelsFeed, bgOf } from '../data/mock-data';

const F = 'var(--font-system)';

/**
 * Instagram-style vertical scroll/swipe snap feed (README §3.4).
 * Works natively with mouse wheel, trackpad and touch. The header counter
 * tracks the current slide via scrollTop/clientHeight rounding.
 */
export function Reels() {
  const app = useApp();
  const nav = useNav();
  const params = useParams();
  const initial = Math.max(0, Math.min(reelsFeed.length - 1, parseInt(params.id ?? '0', 10) || 0));
  const [current, setCurrent] = useState(initial);
  const scrollRef = useRef<HTMLDivElement>(null);
  const didInit = useRef(false);

  // On mount / when the initial index changes, jump straight to that reel.
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    didInit.current = false;
    requestAnimationFrame(() => {
      if (el.clientHeight) {
        el.scrollTop = initial * el.clientHeight;
        didInit.current = true;
      }
    });
  }, [initial]);

  const onScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el || !el.clientHeight) return;
    const idx = Math.max(0, Math.min(reelsFeed.length - 1, Math.round(el.scrollTop / el.clientHeight)));
    setCurrent((c) => (c !== idx ? idx : c));
  }, []);

  return (
<<<<<<< HEAD
    <div style={{ background: '#000', display: 'flex', flexDirection: 'column', overflow: 'hidden' }} className="ae-screen ae-vh-full">
=======
    <div style={{ height: '100vh', background: '#000', display: 'flex', flexDirection: 'column', overflow: 'hidden' }} className="ae-screen">
>>>>>>> d60a72a979a6c5da0874e8b144479f4238e92233
      <header style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px clamp(16px,4vw,40px)', position: 'relative', zIndex: 3, flex: 'none' }}>
        <button onClick={nav.back} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(255,255,255,0.08)', cursor: 'pointer', font: `700 13px/1 ${F}`, color: '#fff', padding: '9px 14px', borderRadius: 10 }}><Icon name="arrow-left" size={16} />Back</button>
        <div style={{ font: `800 15px/1 ${F}`, color: '#fff' }}>Reels</div>
        <span className="ae-tnum" style={{ marginLeft: 'auto', font: `600 12px/1 ${F}`, color: 'rgba(255,255,255,0.6)' }}>{current + 1} / {reelsFeed.length}</span>
      </header>

      <div ref={scrollRef} onScroll={onScroll} className="ae-reelscroll" style={{ flex: 1, minHeight: 0, overflowY: 'scroll', scrollSnapType: 'y mandatory', WebkitOverflowScrolling: 'touch', overscrollBehavior: 'contain' } as React.CSSProperties}>
        {reelsFeed.map((r, i) => {
          const saved = app.isSaved(r.title);
          return (
            <div key={i} style={{ height: '100%', scrollSnapAlign: 'start', scrollSnapStop: 'always', display: 'flex', justifyContent: 'center', background: '#000' } as React.CSSProperties}>
              <div style={{ position: 'relative', width: '100%', maxWidth: 'min(100%, calc((100vh - 58px) * 9 / 16))', height: '100%', background: '#0A0A0F', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', inset: 0, backgroundImage: bgOf(r.thumb), backgroundSize: 'cover', backgroundPosition: 'center' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(10,10,15,0.35) 0%,rgba(10,10,15,0) 26%,rgba(10,10,15,0) 52%,rgba(10,10,15,0.92) 100%)' }} />
                <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', width: 64, height: 64, borderRadius: '50%', background: 'rgba(255,255,255,0.16)', backdropFilter: 'blur(8px)', border: '1.5px solid rgba(255,255,255,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><Icon name="play" size={28} color="#fff" /></div>

                {/* caption */}
                <div style={{ position: 'absolute', left: 16, right: 82, bottom: 30 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 10 }}>
                    <div style={{ width: 34, height: 34, borderRadius: 9, background: 'var(--grad-brand)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', font: `800 12px/1 var(--font-display)`, flex: 'none' }}>AE</div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}><span style={{ font: `700 13px/1 ${F}`, color: '#fff' }}>{r.source}</span><Icon name="badge-check" size={14} color="#fff" /></div>
                      <div style={{ font: `700 9px/1 ${F}`, color: 'rgba(255,255,255,0.65)', letterSpacing: '.1em', marginTop: 4 }}>OFFICIAL CLIP</div>
                    </div>
                  </div>
                  <div style={{ font: `500 14px/1.45 ${F}`, color: '#fff', textWrap: 'pretty' } as React.CSSProperties}>{r.title}</div>
                </div>

                {/* action rail */}
                <div style={{ position: 'absolute', right: 14, bottom: 34, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
                    <div style={{ width: 46, height: 46, borderRadius: '50%', background: 'rgba(255,255,255,0.14)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="eye" size={22} color="#fff" /></div>
                    <span className="ae-tnum" style={{ font: `700 11px/1 ${F}`, color: '#fff' }}>{r.views}</span>
                  </div>
                  <div onClick={() => app.toggleSave({ title: r.title, meta: r.source + ' · Clip', thumb: r.thumb, duration: '0:30' })} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, cursor: 'pointer' }}>
                    <div style={{ width: 46, height: 46, borderRadius: '50%', background: 'rgba(255,255,255,0.14)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="bookmark" size={22} color={saved ? 'var(--accent)' : '#fff'} /></div>
                    <span style={{ font: `700 11px/1 ${F}`, color: '#fff' }}>Save</span>
                  </div>
                  <div onClick={() => shareNow(r.title, app.showToast)} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, cursor: 'pointer' }}>
                    <div style={{ width: 46, height: 46, borderRadius: '50%', background: 'rgba(255,255,255,0.14)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="share-2" size={22} color="#fff" /></div>
                    <span style={{ font: `700 11px/1 ${F}`, color: '#fff' }}>Share</span>
                  </div>
                </div>

                {/* swipe hint */}
                <div style={{ position: 'absolute', left: '50%', bottom: 12, transform: 'translateX(-50%)', display: 'flex', alignItems: 'center', gap: 6, opacity: 0.6, pointerEvents: 'none' }}>
                  <Icon name="chevrons-up" size={15} color="#fff" /><span style={{ font: `600 9px/1 ${F}`, color: '#fff', letterSpacing: '.1em' }}>SWIPE FOR NEXT</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
