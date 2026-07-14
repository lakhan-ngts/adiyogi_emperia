import { useState } from 'react';
import { BackHeader } from '../components/Header';
import { Icon } from '../components/Icon';
import { PlayerShell } from '../components/ui';
import { GoProCard } from '../components/GoProCard';
import { useApp } from '../state/AppContext';
import { useNav, useRouteState, shareNow } from '../lib/nav';
import { highlights, vidCommentsSeed, bgOf, USER, type Comment, type Highlight } from '../data/mock-data';
import { useWidth } from '../lib/useWidth';

const F = 'var(--font-system)';

type VideoItem = { title: string; meta?: string; thumb: string; duration?: string };

export function Video() {
  const app = useApp();
  const nav = useNav();
  const { w } = useWidth();
  const routeVideo = useRouteState<VideoItem>('video');
  const vid = routeVideo || highlights[0];

  const [liked, setLiked] = useState(false);
  const [followed, setFollowed] = useState(false);
  const [comments, setComments] = useState<Comment[]>(vidCommentsSeed);
  const [draft, setDraft] = useState('');

  const saved = app.isSaved(vid.title);
  const saveItem = { title: vid.title, meta: vid.meta && vid.meta.indexOf('view') > -1 ? 'Highlight' : (vid.duration ? vid.duration + ' · Highlight' : 'Highlight'), thumb: vid.thumb, duration: vid.duration || '3:00' };
  const upNext = highlights.filter((h) => h.title !== vid.title).slice(0, 3);
  const sidebar = highlights.slice(0, 3);
  const sidebarPosition = w >= 970 ? 'sticky' : 'static';

  const post = () => {
    const text = draft.trim();
    if (!text) return;
    setComments((cs) => [{ id: 'v' + Date.now(), name: USER.name, initials: USER.initials, bg: '#FF6B1A', time: 'Just now', text, likes: 0 }, ...cs]);
    setDraft('');
  };
  const likeComment = (id: string) => setComments((cs) => cs.map((c) => (c.id === id ? { ...c, likes: c.liked ? c.likes - 1 : c.likes + 1, liked: !c.liked } : c)));

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-app)', paddingBottom: 40 }} className="ae-screen">
      <BackHeader />
      <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%', padding: 'clamp(16px,2.5vw,28px) clamp(16px,4vw,40px)', display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'flex-start' }}>
        <div style={{ flex: '1 1 600px', minWidth: 'min(100%,600px)' }}>
          <PlayerShell bg={vid.thumb} duration={vid.duration} />
          <h1 style={{ font: `700 22px/1.25 ${F}`, color: 'var(--text-primary)', margin: '20px 0 0', textWrap: 'pretty' } as React.CSSProperties}>{vid.title}</h1>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 14, marginTop: 12, paddingBottom: 16, borderBottom: '1px solid var(--border-subtle)' }}>
            <span className="ae-tnum" style={{ font: `500 13px/1 ${F}`, color: 'var(--text-tertiary)' }}>{vid.meta}</span>
            <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
              <button onClick={() => setLiked((v) => !v)} className="h-bg" style={{ display: 'inline-flex', alignItems: 'center', gap: 7, border: '1px solid var(--border)', background: 'var(--card)', cursor: 'pointer', font: `700 13px/1 ${F}`, color: liked ? 'var(--live)' : 'var(--text-secondary)', padding: '10px 14px', borderRadius: 10 }}><Icon name="heart" size={16} />{liked ? '12.5K' : '12.4K'}</button>
              <button onClick={() => shareNow(vid.title, app.showToast)} className="h-bg" style={{ display: 'inline-flex', alignItems: 'center', gap: 7, border: '1px solid var(--border)', background: 'var(--card)', cursor: 'pointer', font: `700 13px/1 ${F}`, color: 'var(--text-secondary)', padding: '10px 14px', borderRadius: 10 }}><Icon name="share-2" size={16} />Share</button>
              <button onClick={() => app.toggleSave(saveItem)} className="h-bg" style={{ display: 'inline-flex', alignItems: 'center', gap: 7, border: '1px solid var(--border)', background: 'var(--card)', cursor: 'pointer', font: `700 13px/1 ${F}`, color: saved ? 'var(--accent)' : 'var(--text-secondary)', padding: '10px 14px', borderRadius: 10 }}><Icon name="bookmark" size={16} />{saved ? 'Saved' : 'Save'}</button>
            </div>
          </div>

          {/* channel */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 16 }}>
            <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--grad-brand)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', font: `700 15px/1 var(--font-display)` }}>AE</div>
            <div style={{ flex: 1 }}><div style={{ font: `700 14px/1.1 ${F}`, color: 'var(--text-primary)' }}>Adiyogi Emperia</div><div style={{ font: `500 12px/1 ${F}`, color: 'var(--text-tertiary)', marginTop: 3 }}>Official · 2.1M followers</div></div>
            <button onClick={() => setFollowed((v) => !v)} className="h-bright" style={{ border: 'none', cursor: 'pointer', font: `700 13px/1 ${F}`, color: '#fff', background: 'var(--grad-brand)', padding: '11px 20px', borderRadius: 10 }}>{followed ? 'Following' : 'Follow'}</button>
          </div>

          {/* description */}
          <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 14, padding: '16px 18px', marginTop: 16 }}>
            <p style={{ font: `500 14px/1.6 ${F}`, color: 'var(--text-secondary)', margin: 0, textWrap: 'pretty' } as React.CSSProperties}>{vid.title} — relive the defining moments in official HD. Catch full replays, match highlights and exclusive angles only on Adiyogi Emperia.</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 14 }}>
              {['#Highlights', '#FullHD', '#AdiyogiEmperia'].map((t) => <span key={t} style={{ font: `600 11px/1 ${F}`, color: 'var(--accent)', background: 'var(--accent-soft)', borderRadius: 999, padding: '7px 12px' }}>{t}</span>)}
            </div>
          </div>

          {/* comments */}
          <div style={{ marginTop: 26 }}>
            <h3 style={{ font: `800 16px/1 ${F}`, color: 'var(--text-primary)', margin: '0 0 16px' }}>Comments <span style={{ color: 'var(--text-tertiary)', fontWeight: 600 }}>· {comments.length}</span></h3>
            <div style={{ display: 'flex', gap: 12, marginBottom: 22 }}>
              <div style={{ width: 38, height: 38, borderRadius: '50%', flex: 'none', background: 'var(--grad-brand)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', font: `800 13px/1 var(--font-display)` }}>AM</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Add a comment…" className="ae-input" style={{ width: '100%', border: '1px solid var(--border)', background: 'var(--card)', borderRadius: 12, padding: '0 14px', height: 44, font: `500 14px/1 ${F}`, color: 'var(--text-primary)', boxSizing: 'border-box' }} />
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 10 }}>
                  <button onClick={post} disabled={!draft.trim()} style={{ cursor: draft.trim() ? 'pointer' : 'not-allowed', border: 'none', font: `700 13px/1 ${F}`, color: draft.trim() ? '#fff' : 'var(--text-tertiary)', background: draft.trim() ? 'var(--grad-brand)' : 'var(--sunken)', padding: '10px 18px', borderRadius: 10 }}>Comment</button>
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              {comments.map((c) => (
                <div key={c.id} style={{ display: 'flex', gap: 12 }}>
                  <div style={{ width: 38, height: 38, borderRadius: '50%', flex: 'none', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', font: `800 12px/1 var(--font-display)`, background: c.bg }}>{c.initials}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><span style={{ font: `700 13px/1 ${F}`, color: 'var(--text-primary)' }}>{c.name}</span><span style={{ font: `500 11px/1 ${F}`, color: 'var(--text-tertiary)' }}>{c.time}</span></div>
                    <p style={{ font: `400 14px/1.55 ${F}`, color: 'var(--text-secondary)', margin: '7px 0 8px', textWrap: 'pretty' } as React.CSSProperties}>{c.text}</p>
                    <span onClick={() => likeComment(c.id)} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, cursor: 'pointer', font: `600 12px/1 ${F}`, color: c.liked ? 'var(--accent)' : 'var(--text-tertiary)' }}><Icon name="heart" size={14} />{c.likes}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* sidebar */}
        <div style={{ flex: '1 1 300px', minWidth: 'min(100%,300px)', display: 'flex', flexDirection: 'column', gap: 24, position: sidebarPosition as React.CSSProperties['position'], top: 80 }}>
          <div>
            <h3 style={{ font: `700 15px/1 ${F}`, color: 'var(--text-primary)', margin: '0 0 14px' }}>Up next</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {upNext.map((u) => <SideVideoRow key={u.id} item={u} onClick={() => nav.video(u)} />)}
            </div>
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}><h3 style={{ font: `700 15px/1 ${F}`, color: 'var(--text-primary)', margin: 0 }}>Trending highlights</h3><span className="h-underline" onClick={() => nav.collection('highlights')} style={{ font: `700 12px/1 ${F}`, color: 'var(--accent)', cursor: 'pointer' }}>See all</span></div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {sidebar.map((h) => <SideVideoRow key={h.id} item={h} play onClick={() => nav.video(h)} />)}
            </div>
          </div>
          <GoProCard heading="Watch it all in Full HD" cta="Go Pro" />
        </div>
      </div>
    </div>
  );
}

function SideVideoRow({ item, play, onClick }: { item: Highlight | VideoItem; play?: boolean; onClick: () => void }) {
  return (
    <div onClick={onClick} className="h-op9" style={{ display: 'flex', gap: 12, cursor: 'pointer', alignItems: 'center' }}>
      <div style={{ position: 'relative', width: 120, height: 70, borderRadius: 10, overflow: 'hidden', flex: 'none', background: '#0A0A0F' }}>
        <div style={{ position: 'absolute', inset: 0, opacity: 0.85, backgroundImage: bgOf(item.thumb), backgroundSize: 'cover', backgroundPosition: 'center' }} />
        {play && <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', width: 30, height: 30, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="play" size={14} color="#fff" /></div>}
        <span className="ae-tnum" style={{ position: 'absolute', right: 5, bottom: 5, font: `700 9px/1 ${F}`, color: '#fff', background: 'rgba(10,10,15,0.8)', padding: '3px 5px', borderRadius: 5 }}>{item.duration}</span>
      </div>
      <div style={{ flex: 1, minWidth: 0 }}><div style={{ font: `600 13px/1.3 ${F}`, color: 'var(--text-primary)', textWrap: 'pretty' } as React.CSSProperties}>{item.title}</div><div className="ae-tnum" style={{ font: `500 11px/1 ${F}`, color: 'var(--text-tertiary)', marginTop: 6 }}>{item.meta}</div></div>
    </div>
  );
}
