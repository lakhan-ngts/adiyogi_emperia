import { useState } from 'react';
import { BackHeader } from '../components/Header';
import { Icon } from '../components/Icon';
import { GoProCard } from '../components/GoProCard';
import { useApp } from '../state/AppContext';
import { useNav, useRouteState, shareNow } from '../lib/nav';
import { news, storyCommentsSeed, highlights, bgOf, USER, type Comment } from '../data/mock-data';
import { useWidth } from '../lib/useWidth';

const F = 'var(--font-system)';

type StoryItem = (typeof news)[number];

export function Story() {
  const app = useApp();
  const nav = useNav();
  const { w } = useWidth();
  const routeStory = useRouteState<StoryItem>('story');
  const story = routeStory || news[0];

  const [liked, setLiked] = useState(false);
  const [comments, setComments] = useState<Comment[]>(storyCommentsSeed);
  const [draft, setDraft] = useState('');

  const related = news.filter((n) => n.title !== story.title);
  const sidebar = highlights.slice(0, 3);
  const sidebarPosition = w >= 970 ? 'sticky' : 'static';

  const post = () => {
    const text = draft.trim();
    if (!text) return;
    setComments((cs) => [{ id: 'c' + Date.now(), name: USER.name, initials: USER.initials, bg: '#FF6B1A', time: 'Just now', text, likes: 0 }, ...cs]);
    setDraft('');
  };
  const likeComment = (id: string) => setComments((cs) => cs.map((c) => (c.id === id ? { ...c, likes: c.liked ? c.likes - 1 : c.likes + 1, liked: !c.liked } : c)));

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-app)', paddingBottom: 40 }} className="ae-screen">
      <BackHeader />
      <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%', padding: 'clamp(16px,2.5vw,28px) clamp(16px,4vw,40px)', display: 'flex', flexWrap: 'wrap', gap: 32, alignItems: 'flex-start' }}>
        <article style={{ flex: '1 1 560px', minWidth: 'min(100%,560px)', maxWidth: 720 }}>
          <div style={{ font: `800 11px/1 ${F}`, letterSpacing: '.12em', color: 'var(--accent)', marginBottom: 14 }}>{story.tag}</div>
          <h1 style={{ font: `800 clamp(1.8rem,3.4vw,2.6rem)/1.15 ${F}`, letterSpacing: '-.01em', color: 'var(--text-primary)', margin: 0, textWrap: 'pretty' } as React.CSSProperties}>{story.title}</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '20px 0 24px' }}>
            <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--sunken)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', font: `700 13px/1 var(--font-display)`, color: 'var(--text-secondary)' }}>{story.authorInitials}</div>
            <div><div style={{ font: `700 13px/1.1 ${F}`, color: 'var(--text-primary)' }}>By {story.author}</div><div style={{ font: `500 12px/1 ${F}`, color: 'var(--text-tertiary)', marginTop: 3 }}>{story.meta} · 4 min read</div></div>
            <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
              <button className="h-bg" style={{ width: 40, height: 40, borderRadius: 10, border: '1px solid var(--border)', background: 'var(--card)', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="bookmark" size={17} color="var(--text-secondary)" /></button>
              <button onClick={() => shareNow(story.title, app.showToast)} className="h-bg" style={{ width: 40, height: 40, borderRadius: 10, border: '1px solid var(--border)', background: 'var(--card)', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="share-2" size={17} color="var(--text-secondary)" /></button>
            </div>
          </div>
          <div style={{ borderRadius: 16, overflow: 'hidden', background: '#0A0A0F', aspectRatio: '16/9', marginBottom: 24 }}><div style={{ width: '100%', height: '100%', backgroundImage: bgOf(story.thumb), backgroundSize: 'cover', backgroundPosition: 'center' }} /></div>
          <p style={{ font: `500 17px/1.75 ${F}`, color: 'var(--text-primary)', margin: '0 0 20px', textWrap: 'pretty' } as React.CSSProperties}>{story.lede}</p>
          <p style={{ font: `400 16px/1.8 ${F}`, color: 'var(--text-secondary)', margin: '0 0 18px', textWrap: 'pretty' } as React.CSSProperties}>The result confirms a place in the knockout stage with two games to spare, capping a run of form that has seen the side win five of their last six. Their bowling unit, in particular, has been the difference — squeezing the middle overs and defending totals that once looked below par.</p>
          <p style={{ font: `400 16px/1.8 ${F}`, color: 'var(--text-secondary)', margin: '0 0 18px', textWrap: 'pretty' } as React.CSSProperties}>"We spoke about staying calm under pressure, and the group delivered," the captain said afterward. "There's still work to do, but the belief in this dressing room is something special right now."</p>
          <blockquote style={{ margin: '24px 0', padding: '16px 22px', borderLeft: '3px solid var(--accent)', background: 'var(--card)', borderRadius: '0 12px 12px 0', font: `600 18px/1.6 ${F}`, color: 'var(--text-primary)' }}>"This is the best we've played all season — and we're peaking at the right time."</blockquote>
          <p style={{ font: `400 16px/1.8 ${F}`, color: 'var(--text-secondary)', margin: '0 0 18px', textWrap: 'pretty' } as React.CSSProperties}>Attention now turns to a blockbuster clash next week, with a top-two finish — and the advantage that comes with it — very much on the line.</p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, margin: '26px 0 22px' }}>
            {[`#${story.tag}`, '#Playoffs', '#Season2026'].map((t) => <span key={t} style={{ font: `600 12px/1 ${F}`, color: 'var(--text-secondary)', background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 999, padding: '8px 14px' }}>{t}</span>)}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10, padding: '16px 0', borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)', marginBottom: 30 }}>
            <button onClick={() => setLiked((v) => !v)} className="h-accent-border" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, border: '1px solid var(--border)', background: 'var(--card)', cursor: 'pointer', font: `700 13px/1 ${F}`, color: liked ? 'var(--live)' : 'var(--text-secondary)', padding: '11px 16px', borderRadius: 10 }}><Icon name="heart" size={16} />{liked ? '1.9K' : '1.8K'}</button>
            <button onClick={() => shareNow(story.title, app.showToast)} className="h-accent-border" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, border: '1px solid var(--border)', background: 'var(--card)', cursor: 'pointer', font: `700 13px/1 ${F}`, color: 'var(--text-secondary)', padding: '11px 16px', borderRadius: 10 }}><Icon name="share-2" size={16} />Share</button>
            <button className="h-accent-border" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, border: '1px solid var(--border)', background: 'var(--card)', cursor: 'pointer', font: `700 13px/1 ${F}`, color: 'var(--text-secondary)', padding: '11px 16px', borderRadius: 10, marginLeft: 'auto' }}><Icon name="bookmark" size={16} />Save</button>
          </div>

          {/* comments */}
          <div>
            <h3 style={{ font: `800 17px/1 ${F}`, color: 'var(--text-primary)', margin: '0 0 16px' }}>Comments <span style={{ color: 'var(--text-tertiary)', fontWeight: 600 }}>· {comments.length}</span></h3>
            <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
              <div style={{ width: 40, height: 40, borderRadius: '50%', flex: 'none', background: 'var(--grad-brand)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', font: `800 14px/1 var(--font-display)` }}>AM</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <textarea value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); post(); } }} placeholder="Add a comment…" rows={2} className="ae-input" style={{ width: '100%', resize: 'vertical', border: '1px solid var(--border)', background: 'var(--card)', borderRadius: 12, padding: '12px 14px', font: `500 14px/1.5 ${F}`, color: 'var(--text-primary)', boxSizing: 'border-box' }} />
                <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 10 }}>
                  <button onClick={post} disabled={!draft.trim()} style={{ cursor: draft.trim() ? 'pointer' : 'not-allowed', border: 'none', font: `700 13px/1 ${F}`, color: draft.trim() ? '#fff' : 'var(--text-tertiary)', background: draft.trim() ? 'var(--grad-brand)' : 'var(--sunken)', padding: '11px 20px', borderRadius: 10 }}>Post comment</button>
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              {comments.map((c) => (
                <div key={c.id} style={{ display: 'flex', gap: 12 }}>
                  <div style={{ width: 40, height: 40, borderRadius: '50%', flex: 'none', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', font: `800 13px/1 var(--font-display)`, background: c.bg }}>{c.initials}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><span style={{ font: `700 13px/1 ${F}`, color: 'var(--text-primary)' }}>{c.name}</span><span style={{ font: `500 11px/1 ${F}`, color: 'var(--text-tertiary)' }}>{c.time}</span></div>
                    <p style={{ font: `400 14px/1.55 ${F}`, color: 'var(--text-secondary)', margin: '7px 0 8px', textWrap: 'pretty' } as React.CSSProperties}>{c.text}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                      <span onClick={() => likeComment(c.id)} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, cursor: 'pointer', font: `600 12px/1 ${F}`, color: c.liked ? 'var(--accent)' : 'var(--text-tertiary)' }}><Icon name="heart" size={14} />{c.likes}</span>
                      <span className="h-textprimary" style={{ font: `600 12px/1 ${F}`, color: 'var(--text-tertiary)', cursor: 'pointer' }}>Reply</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </article>

        <aside style={{ flex: '1 1 280px', minWidth: 'min(100%,280px)', display: 'flex', flexDirection: 'column', gap: 26, position: sidebarPosition as React.CSSProperties['position'], top: 80 }}>
          <div>
            <h3 style={{ font: `700 15px/1 ${F}`, color: 'var(--text-primary)', margin: '0 0 14px' }}>Related stories</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {related.map((r, i) => (
                <div key={i} onClick={() => nav.story(r)} className="h-strong" style={{ display: 'flex', gap: 12, cursor: 'pointer', background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, padding: 10 }}>
                  <div style={{ width: 84, height: 56, borderRadius: 8, overflow: 'hidden', flex: 'none', background: '#0A0A0F' }}><div style={{ width: '100%', height: '100%', opacity: 0.9, backgroundImage: bgOf(r.thumb), backgroundSize: 'cover', backgroundPosition: 'center' }} /></div>
                  <div style={{ flex: 1, minWidth: 0 }}><div style={{ font: `800 8px/1 ${F}`, letterSpacing: '.1em', color: 'var(--accent)', marginBottom: 5 }}>{r.tag}</div><div style={{ font: `700 12px/1.3 ${F}`, color: 'var(--text-primary)', textWrap: 'pretty' } as React.CSSProperties}>{r.title}</div></div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}><h3 style={{ font: `700 15px/1 ${F}`, color: 'var(--text-primary)', margin: 0 }}>Trending highlights</h3><span className="h-underline" onClick={() => nav.collection('highlights')} style={{ font: `700 12px/1 ${F}`, color: 'var(--accent)', cursor: 'pointer' }}>See all</span></div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {sidebar.map((h) => (
                <div key={h.id} onClick={() => nav.video(h)} className="h-op9" style={{ display: 'flex', gap: 12, cursor: 'pointer', alignItems: 'center' }}>
                  <div style={{ position: 'relative', width: 84, height: 52, borderRadius: 8, overflow: 'hidden', flex: 'none', background: '#0A0A0F' }}><div style={{ position: 'absolute', inset: 0, opacity: 0.9, backgroundImage: bgOf(h.thumb), backgroundSize: 'cover', backgroundPosition: 'center' }} /><div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', width: 26, height: 26, borderRadius: '50%', background: 'rgba(255,255,255,0.22)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon name="play" size={12} color="#fff" /></div></div>
                  <div style={{ flex: 1, minWidth: 0 }}><div style={{ font: `700 12px/1.3 ${F}`, color: 'var(--text-primary)', textWrap: 'pretty' } as React.CSSProperties}>{h.title}</div><div className="ae-tnum" style={{ font: `500 11px/1 ${F}`, color: 'var(--text-tertiary)', marginTop: 5 }}>{h.meta}</div></div>
                </div>
              ))}
            </div>
          </div>
          <GoProCard heading="Go ad-free, in Full HD" body="Every match, every league — from just ₹83/mo on the annual pass." cta="Upgrade to Pro" arrow />
        </aside>
      </div>
    </div>
  );
}
