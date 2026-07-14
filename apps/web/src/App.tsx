import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect, lazy, Suspense } from 'react';
import { Overlays } from './components/Overlays';
import { Toast } from './components/ui';
import { useApp } from './state/AppContext';

// Home loads eagerly (it's the default landing route, needed immediately on
// first paint either way). Every other page is code-split so visiting Home
// never downloads Plans/Subscription/Legal/Auth code it doesn't need yet.
import { Home } from './pages/Home';
const Match = lazy(() => import('./pages/Match').then((m) => ({ default: m.Match })));
const Video = lazy(() => import('./pages/Video').then((m) => ({ default: m.Video })));
const Reels = lazy(() => import('./pages/Reels').then((m) => ({ default: m.Reels })));
const Story = lazy(() => import('./pages/Story').then((m) => ({ default: m.Story })));
const LeaguesBrowse = lazy(() => import('./pages/LeaguesBrowse').then((m) => ({ default: m.LeaguesBrowse })));
const League = lazy(() => import('./pages/League').then((m) => ({ default: m.League })));
const Schedule = lazy(() => import('./pages/Schedule').then((m) => ({ default: m.Schedule })));
const Collection = lazy(() => import('./pages/Collection').then((m) => ({ default: m.Collection })));
const Plans = lazy(() => import('./pages/Plans').then((m) => ({ default: m.Plans })));
const Subscription = lazy(() => import('./pages/Subscription').then((m) => ({ default: m.Subscription })));
const Profile = lazy(() => import('./pages/Profile').then((m) => ({ default: m.Profile })));
const ProfileSection = lazy(() => import('./pages/ProfileSection').then((m) => ({ default: m.ProfileSection })));
const EditProfile = lazy(() => import('./pages/EditProfile').then((m) => ({ default: m.EditProfile })));
const Signup = lazy(() => import('./pages/auth/Signup').then((m) => ({ default: m.Signup })));
const Login = lazy(() => import('./pages/auth/Login').then((m) => ({ default: m.Login })));
const Otp = lazy(() => import('./pages/auth/Otp').then((m) => ({ default: m.Otp })));
const LegalPage = lazy(() => import('./pages/legal/LegalPage').then((m) => ({ default: m.LegalPage })));

/** Reset scroll to top on every route change (mirrors openView/goBack). */
function ScrollReset() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

/** Blank, theme-matched placeholder while a lazy route chunk loads. */
function RouteFallback() {
  return <div style={{ minHeight: '100vh', background: 'var(--bg-app)' }} />;
}

export function App() {
  const app = useApp();
  return (
    <>
      <ScrollReset />
      <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/match/:id" element={<Match />} />
        <Route path="/watch/:id" element={<Video />} />
        <Route path="/reels" element={<Reels />} />
        <Route path="/reels/:id" element={<Reels />} />
        <Route path="/news/:id" element={<Story />} />
        <Route path="/leagues" element={<LeaguesBrowse />} />
        <Route path="/leagues/:id" element={<League />} />
        <Route path="/schedule" element={<Schedule />} />
        <Route path="/history" element={<Collection kind="history" />} />
        <Route path="/live" element={<Collection kind="live" />} />
        <Route path="/highlights" element={<Collection kind="highlights" />} />
        <Route path="/plans" element={<Plans />} />
        <Route path="/subscribe" element={<Subscription step="manage" />} />
        <Route path="/subscribe/choose" element={<Subscription step="choose" />} />
        <Route path="/subscribe/checkout" element={<Subscription step="checkout" />} />
        <Route path="/subscribe/success" element={<Subscription step="success" />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/profile/edit" element={<EditProfile />} />
        <Route path="/profile/watchlist" element={<ProfileSection sec="watchlist" />} />
        <Route path="/profile/notifications" element={<ProfileSection sec="notifications" />} />
        <Route path="/profile/settings" element={<ProfileSection sec="settings" />} />
        <Route path="/profile/help" element={<ProfileSection sec="help" />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/verify" element={<Otp />} />
        <Route path="/about" element={<LegalPage slug="about" />} />
        <Route path="/terms" element={<LegalPage slug="terms" />} />
        <Route path="/privacy" element={<LegalPage slug="privacy" />} />
        <Route path="/cookies" element={<LegalPage slug="cookies" />} />
        <Route path="/refund" element={<LegalPage slug="refund" />} />
        <Route path="/disclaimer" element={<LegalPage slug="disclaimer" />} />
        <Route path="/contact" element={<LegalPage slug="contact" />} />
        <Route path="*" element={<Home />} />
      </Routes>
      </Suspense>
      <Overlays />
      <Toast message={app.toast} />
    </>
  );
}
