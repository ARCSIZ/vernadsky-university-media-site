import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  ABOUT_FACTS,
  CONTACTS_DEFAULT,
  HERO_STATS,
  TEAM_DEFAULT,
  VK_DEFAULT,
  type FactItem,
  type StatItem,
  type TeamMember,
} from "./data";

/* ------------------------------- types ------------------------------- */

export interface MediaContacts {
  address: string;
  phone: string;
  email: string;
  hours: string;
  telegram: string;
}

export interface MediaEvent {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  time: string;
  place: string;
  type: string;
  description: string;
  published: boolean;
}

export interface GalleryItem {
  id: string;
  src: string;
  caption: string;
  category: string;
  tall?: boolean;
}

export interface VkSettings {
  url: string;
  groupId: string;
  title: string;
  handle: string;
}

export type RequestStatus = "new" | "in_progress" | "done";

export interface MediaRequest {
  id: string;
  createdAt: string;
  name: string;
  contact: string;
  topic: string;
  message: string;
  status: RequestStatus;
}

export interface Analytics {
  total: number;
  days: Record<string, number>;
  sections: Record<string, number>;
  sources: Record<string, number>;
  devices: Record<string, number>;
  sessions: number;
  updatedAt: string;
}

export interface SiteContent {
  contacts: MediaContacts;
  team: TeamMember[];
  events: MediaEvent[];
  gallery: GalleryItem[];
  vk: VkSettings;
  heroStats: StatItem[];
  aboutFacts: FactItem[];
  metrikaId: string;
}

const SITE_KEY = "vernadsky_college_media_content_v2";
const REQ_KEY = "vernadsky_college_media_requests_v2";
const ANALYTICS_KEY = "vernadsky_college_media_analytics_v2";
const SESSION_KEY = "vernadsky_college_media_session";

export const EVENTS_DEFAULT: MediaEvent[] = [];

const DEFAULT_CONTENT: SiteContent = {
  contacts: CONTACTS_DEFAULT,
  team: TEAM_DEFAULT,
  events: EVENTS_DEFAULT,
  gallery: [],
  vk: VK_DEFAULT,
  heroStats: HERO_STATS,
  aboutFacts: ABOUT_FACTS,
  metrikaId: "",
};

const EMPTY_ANALYTICS: Analytics = {
  total: 0,
  days: {},
  sections: {},
  sources: {},
  devices: {},
  sessions: 0,
  updatedAt: new Date().toISOString(),
};

/* ---------------------------- storage utils --------------------------- */

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

const today = () => new Date().toISOString().slice(0, 10);

function detectDevice(): string {
  const ua = navigator.userAgent.toLowerCase();
  if (/ipad|tablet|playbook|silk/.test(ua)) return "Планшеты";
  if (/mobile|iphone|android|touch/.test(ua)) return "Смартфоны";
  return "Компьютеры";
}

function detectSource(): string {
  if (!document.referrer) return "Прямые заходы";
  try {
    const host = new URL(document.referrer).hostname.replace(/^www\./, "");
    if (!host || host === location.hostname) return "Внутренние переходы";
    return host;
  } catch {
    return "Другое";
  }
}

/* ------------------------------- context ------------------------------ */

interface StoreValue {
  content: SiteContent;
  setContacts: (v: MediaContacts) => void;
  setTeam: (v: TeamMember[]) => void;
  setEvents: (v: MediaEvent[]) => void;
  setGallery: (v: GalleryItem[]) => void;
  setVk: (v: VkSettings) => void;
  setHeroStats: (v: StatItem[]) => void;
  setAboutFacts: (v: FactItem[]) => void;
  setMetrikaId: (v: string) => void;
  resetContent: () => void;
  requests: MediaRequest[];
  addRequest: (r: Omit<MediaRequest, "id" | "createdAt" | "status">) => void;
  updateRequest: (id: string, patch: Partial<MediaRequest>) => void;
  deleteRequest: (id: string) => void;
  analytics: Analytics;
  trackSection: (id: string) => void;
  storageError: string;
}

const StoreContext = createContext<StoreValue | null>(null);
let visitTracked = false;

export function StoreProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(() => {
    const saved = read<Partial<SiteContent>>(SITE_KEY, {});
    return {
      contacts: { ...DEFAULT_CONTENT.contacts, ...(saved.contacts || {}) },
      team: saved.team ?? DEFAULT_CONTENT.team,
      events: saved.events ?? DEFAULT_CONTENT.events,
      gallery: saved.gallery ?? DEFAULT_CONTENT.gallery,
      vk: { ...DEFAULT_CONTENT.vk, ...(saved.vk || {}) },
      heroStats: saved.heroStats ?? DEFAULT_CONTENT.heroStats,
      aboutFacts: saved.aboutFacts ?? DEFAULT_CONTENT.aboutFacts,
      metrikaId: saved.metrikaId ?? DEFAULT_CONTENT.metrikaId,
    };
  });
  const [requests, setRequests] = useState<MediaRequest[]>(() => read<MediaRequest[]>(REQ_KEY, []));
  const [analytics, setAnalytics] = useState<Analytics>(() => read<Analytics>(ANALYTICS_KEY, EMPTY_ANALYTICS));
  const [storageError, setStorageError] = useState("");

  useEffect(() => {
    if (!write(SITE_KEY, content) && !storageError) {
      setStorageError("Не удалось сохранить данные: превышен лимит памяти браузера.");
    }
  }, [content]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    write(REQ_KEY, requests);
  }, [requests]);

  useEffect(() => {
    write(ANALYTICS_KEY, analytics);
  }, [analytics]);

  // синхронизация между вкладками
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === SITE_KEY) {
        const saved = read<Partial<SiteContent>>(SITE_KEY, {});
        setContent({
          contacts: { ...DEFAULT_CONTENT.contacts, ...(saved.contacts || {}) },
          team: saved.team ?? DEFAULT_CONTENT.team,
          events: saved.events ?? DEFAULT_CONTENT.events,
          gallery: saved.gallery ?? DEFAULT_CONTENT.gallery,
          vk: { ...DEFAULT_CONTENT.vk, ...(saved.vk || {}) },
          heroStats: saved.heroStats ?? DEFAULT_CONTENT.heroStats,
          aboutFacts: saved.aboutFacts ?? DEFAULT_CONTENT.aboutFacts,
          metrikaId: saved.metrikaId ?? DEFAULT_CONTENT.metrikaId,
        });
      }
      if (e.key === REQ_KEY) setRequests(read<MediaRequest[]>(REQ_KEY, []));
      if (e.key === ANALYTICS_KEY) setAnalytics(read<Analytics>(ANALYTICS_KEY, EMPTY_ANALYTICS));
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  // one visit per page load (admin pages are not counted)
  useEffect(() => {
    if (visitTracked) return;
    visitTracked = true;
    const isAdmin = location.pathname.toLowerCase().includes("mediaadministrator") || location.hash.toLowerCase().includes("mediaadministrator");
    if (isAdmin) return;
    const isNewSession = !sessionStorage.getItem(SESSION_KEY);
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      /* noop */
    }
    setAnalytics((a) => {
      const d = today();
      return {
        ...a,
        total: a.total + 1,
        sessions: a.sessions + (isNewSession ? 1 : 0),
        days: { ...a.days, [d]: (a.days[d] || 0) + 1 },
        sources: (() => {
          const s = detectSource();
          return { ...a.sources, [s]: (a.sources[s] || 0) + 1 };
        })(),
        devices: (() => {
          const s = detectDevice();
          return { ...a.devices, [s]: (a.devices[s] || 0) + 1 };
        })(),
        updatedAt: new Date().toISOString(),
      };
    });
  }, []);

  const trackSection = useCallback((id: string) => {
    const doneKey = "vernadsky_college_media_seen_" + id;
    try {
      if (sessionStorage.getItem(doneKey)) return;
      sessionStorage.setItem(doneKey, "1");
    } catch {
      /* noop */
    }
    setAnalytics((a) => ({ ...a, sections: { ...a.sections, [id]: (a.sections[id] || 0) + 1 } }));
  }, []);

  const addRequest = useCallback((r: Omit<MediaRequest, "id" | "createdAt" | "status">) => {
    const item: MediaRequest = {
      ...r,
      id: `REQ-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
      status: "new",
    };
    setRequests((prev) => [item, ...prev]);
  }, []);

  const value = useMemo<StoreValue>(
    () => ({
      content,
      setContacts: (contacts) => setContent((c) => ({ ...c, contacts })),
      setTeam: (team) => setContent((c) => ({ ...c, team })),
      setEvents: (events) => setContent((c) => ({ ...c, events })),
      setGallery: (gallery) => setContent((c) => ({ ...c, gallery })),
      setVk: (vk) => setContent((c) => ({ ...c, vk })),
      setHeroStats: (heroStats) => setContent((c) => ({ ...c, heroStats })),
      setAboutFacts: (aboutFacts) => setContent((c) => ({ ...c, aboutFacts })),
      setMetrikaId: (metrikaId) => setContent((c) => ({ ...c, metrikaId })),
      resetContent: () => setContent(DEFAULT_CONTENT),
      requests,
      addRequest,
      updateRequest: (id, patch) => setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r))),
      deleteRequest: (id) => setRequests((prev) => prev.filter((r) => r.id !== id)),
      analytics,
      trackSection,
      storageError,
    }),
    [content, requests, analytics, addRequest, trackSection, storageError],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
