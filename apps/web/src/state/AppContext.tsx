import { createContext, useContext, useState, useCallback, useRef, useEffect, ReactNode } from 'react';
import {
  savedMapSeed,
  devicesSeed,
  notifInitRead,
  type SavedItem,
} from '../data/mock-data';

/**
 * Global UI state (README §5, §9.1): signedIn, watchlist (savedMap), settings,
 * toasts, and every overlay flag. Trivial UI prefs persist to localStorage so
 * they survive reload; everything else is derived from the mock data module.
 * When the real backend arrives, these setters become API calls — no UI change.
 */

type Settings = {
  vidQuality: string;
  appLang: string;
  commLang: string;
  tz: string;
  notif: Record<string, boolean>;
  setts: Record<string, boolean>;
};

type Device = { id: string; name: string; meta: string; icon: string; current: boolean };

interface AppState {
  signedIn: boolean;
  signIn: () => void;
  signOut: () => void;

  savedMap: Record<string, SavedItem>;
  isSaved: (title: string) => boolean;
  toggleSave: (item: SavedItem) => void;
  removeSaved: (title: string) => void;

  settings: Settings;
  setSetting: <K extends keyof Settings>(key: K, value: Settings[K]) => void;
  toggleNotifPref: (k: string) => void;
  toggleSetting: (k: string) => void;

  devices: Device[];
  signOutDevice: (id: string) => void;

  readNotifs: Record<string, boolean>;
  markNotifRead: (id: string) => void;
  markAllNotifsRead: (ids: string[]) => void;

  favSports: string[];
  toggleFavSport: (name: string) => void;

  toast: string;
  showToast: (msg: string) => void;

  // Overlays
  searchOpen: boolean;
  setSearchOpen: (v: boolean) => void;
  notifOpen: boolean;
  setNotifOpen: (v: boolean) => void;
  sportPickerOpen: boolean;
  setSportPickerOpen: (v: boolean) => void;
  supportOpen: boolean;
  setSupportOpen: (v: boolean) => void;
  confirmClear: boolean;
  setConfirmClear: (v: boolean) => void;
}

const AppContext = createContext<AppState | null>(null);

const LS_KEY = 'ae_state_v1';

function loadPersisted() {
  if (typeof localStorage === 'undefined') return null;
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const persisted = loadPersisted();

  const [signedIn, setSignedIn] = useState<boolean>(persisted?.signedIn ?? false);
  const [savedMap, setSavedMap] = useState<Record<string, SavedItem>>(persisted?.savedMap ?? savedMapSeed);
  const [settings, setSettings] = useState<Settings>(
    persisted?.settings ?? {
      vidQuality: 'auto',
      appLang: 'English',
      commLang: 'English',
      tz: 'IST',
      notif: { start: true, scores: true, highlights: false, offers: false },
      setts: { autoplay: true, saver: false },
    },
  );
  const [devices, setDevices] = useState<Device[]>(devicesSeed);
  const [readNotifs, setReadNotifs] = useState<Record<string, boolean>>({ ...notifInitRead });
  const [favSports, setFavSports] = useState<string[]>(persisted?.favSports ?? ['Cricket', 'Football']);
  const [toast, setToast] = useState('');

  const [searchOpen, setSearchOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [sportPickerOpen, setSportPickerOpen] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);

  // Persist trivial prefs.
  useEffect(() => {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify({ signedIn, savedMap, settings, favSports }));
    } catch {
      /* ignore */
    }
  }, [signedIn, savedMap, settings, favSports]);

  const toastTimer = useRef<ReturnType<typeof setTimeout>>();
  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 2200);
  }, []);

  const isSaved = useCallback((title: string) => !!savedMap[title], [savedMap]);
  const toggleSave = useCallback(
    (item: SavedItem) => {
      const wasSaved = !!savedMap[item.title];
      setSavedMap((m) => {
        const next = { ...m };
        if (next[item.title]) delete next[item.title];
        else next[item.title] = item;
        return next;
      });
      showToast(wasSaved ? 'Removed from Watchlist' : 'Added to your Watchlist');
    },
    [savedMap, showToast],
  );
  const removeSaved = useCallback(
    (title: string) => {
      setSavedMap((m) => {
        const next = { ...m };
        delete next[title];
        return next;
      });
      showToast('Removed from Watchlist');
    },
    [showToast],
  );

  const setSetting = useCallback(<K extends keyof Settings>(key: K, value: Settings[K]) => {
    setSettings((s) => ({ ...s, [key]: value }));
  }, []);
  const toggleNotifPref = useCallback((k: string) => {
    setSettings((s) => ({ ...s, notif: { ...s.notif, [k]: !s.notif[k] } }));
  }, []);
  const toggleSetting = useCallback((k: string) => {
    setSettings((s) => ({ ...s, setts: { ...s.setts, [k]: !s.setts[k] } }));
  }, []);

  const signOutDevice = useCallback(
    (id: string) => {
      const d = devices.find((x) => x.id === id);
      setDevices((list) => list.filter((x) => x.id !== id));
      if (d) showToast('Signed out of ' + d.name);
    },
    [devices, showToast],
  );

  const markNotifRead = useCallback((id: string) => setReadNotifs((r) => ({ ...r, [id]: true })), []);
  const markAllNotifsRead = useCallback((ids: string[]) => {
    setReadNotifs((r) => {
      const next = { ...r };
      ids.forEach((id) => (next[id] = true));
      return next;
    });
  }, []);

  const toggleFavSport = useCallback((name: string) => {
    setFavSports((cur) => (cur.indexOf(name) > -1 ? cur.filter((n) => n !== name) : [...cur, name]));
  }, []);

  const signIn = useCallback(() => setSignedIn(true), []);
  const signOut = useCallback(() => {
    setSignedIn(false);
    setNotifOpen(false);
  }, []);

  const value: AppState = {
    signedIn, signIn, signOut,
    savedMap, isSaved, toggleSave, removeSaved,
    settings, setSetting, toggleNotifPref, toggleSetting,
    devices, signOutDevice,
    readNotifs, markNotifRead, markAllNotifsRead,
    favSports, toggleFavSport,
    toast, showToast,
    searchOpen, setSearchOpen,
    notifOpen, setNotifOpen,
    sportPickerOpen, setSportPickerOpen,
    supportOpen, setSupportOpen,
    confirmClear, setConfirmClear,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
