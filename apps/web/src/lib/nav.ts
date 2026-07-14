import { useNavigate, useLocation } from 'react-router-dom';
import { useCallback } from 'react';
import type { Match, Highlight, NewsItem, League } from '../data/mock-data';

/**
 * Real URLs per the route map (README §9.3). The prototype's in-memory `view`
 * stack is replaced by the browser router — Back/Forward come free. Item
 * objects ride along in router `state` so we keep mock data in memory while the
 * URL stays linkable/shareable (deep-loads fall back to sensible defaults).
 */

export const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').slice(0, 60) || 'item';

export const matchPath = (m: { an: string; bn: string }) => `/match/${slugify(m.an + '-vs-' + m.bn)}`;
export const videoPath = (v: { title: string }) => `/watch/${slugify(v.title)}`;
export const storyPath = (s: { title: string }) => `/news/${slugify(s.title)}`;
export const leaguePath = (l: { code: string }) => `/leagues/${l.code.toLowerCase()}`;
export const reelsPath = (index?: number) => (index != null ? `/reels/${index}` : '/reels');

/** Collection route slugs. */
export const collectionPath = (kind: 'history' | 'live' | 'highlights') =>
  ({ history: '/history', live: '/live', highlights: '/highlights' })[kind];

/** Hook: navigate + scroll to top (mirrors openView/goBack resetting scroll). */
export function useGo() {
  const navigate = useNavigate();
  return useCallback(
    (to: string, state?: unknown) => {
      navigate(to, state ? { state } : undefined);
      if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [navigate],
  );
}

/** Convenience navigators that carry the item in router state. */
export function useNav() {
  const go = useGo();
  const navigate = useNavigate();
  return {
    go,
    home: () => go('/'),
    back: () => {
      navigate(-1);
      if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'auto' });
    },
    match: (m: Match) => go(matchPath(m), { match: m }),
    video: (v: Highlight | { title: string; meta?: string; thumb: string; duration?: string }) =>
      go(videoPath(v), { video: v }),
    story: (s: NewsItem & { authorInitials?: string; lede?: string }) => go(storyPath(s), { story: s }),
    league: (l: League) => go(leaguePath(l), { league: l }),
    reels: (index?: number) => go(reelsPath(index)),
    leaguesBrowse: (sport?: string) => go(sport ? `/leagues?sport=${encodeURIComponent(sport)}` : '/leagues'),
    schedule: () => go('/schedule'),
    plans: () => go('/plans'),
    collection: (kind: 'history' | 'live' | 'highlights') => go(collectionPath(kind)),
    profile: () => go('/profile'),
    profileSec: (k: string) => go(`/profile/${k}`),
    signup: () => go('/signup'),
    login: () => go('/login'),
    otp: () => go('/verify'),
    legal: (slug: string) => go('/' + slug),
    sub: (step?: string) => go(step && step !== 'manage' ? `/subscribe/${step}` : '/subscribe'),
  };
}

/** Read the item object passed via router state (falls back to undefined). */
export function useRouteState<T = unknown>(key: string): T | undefined {
  const loc = useLocation();
  const st = loc.state as Record<string, unknown> | null;
  return st ? (st[key] as T) : undefined;
}

/** Web Share with clipboard fallback → toast. */
export function shareNow(title: string, showToast: (m: string) => void) {
  const url = typeof window !== 'undefined' ? window.location.href : '';
  if (typeof navigator !== 'undefined' && navigator.share) {
    navigator.share({ title: title || 'Adiyogi Emperia', url }).catch(() => {});
  } else if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(url).then(() => showToast('Link copied to clipboard')).catch(() => showToast('Could not copy link'));
  } else {
    showToast('Link copied to clipboard');
  }
}
