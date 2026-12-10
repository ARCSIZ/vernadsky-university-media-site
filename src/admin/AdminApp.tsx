import { useEffect, useState, type ReactNode } from "react";
import { getSession, logout, type Session } from "../auth";
import { useStore } from "../store";
import { Logo, LogoMark } from "../components/Logo";
import { ArrowUpRight, Close, VK } from "../components/Icons";
import { AdminLogin } from "./AdminLogin";
import {
  Btn,
  IcoCalendar,
  IcoChart,
  IcoGear,
  IcoGrid,
  IcoImage,
  IcoInbox,
  IcoLogout,
  IcoMenu,
  IcoPhone,
  IcoUsers,
} from "./AdminUI";
import { Overview, AnalyticsView } from "./Dashboard";
import { RequestsView, EventsView, TeamView, GalleryView, ContactsView } from "./Content";
import { SettingsView } from "./Settings";
import { AccountsView, TechSettingsView } from "./TechAdmin";

export type AdminTab =
  | "overview"
  | "requests"
  | "events"
  | "team"
  | "gallery"
  | "contacts"
  | "analytics"
  | "accounts"
  | "tech"
  | "settings";

const TABS: { id: AdminTab; label: string; Icon: (p: { width?: number; height?: number }) => ReactNode; roles: Session["role"][] }[] = [
  { id: "overview", label: "Обзор", Icon: IcoGrid, roles: ["tech", "admin"] },
  { id: "requests", label: "Заявки", Icon: IcoInbox, roles: ["admin"] },
  { id: "events", label: "Мероприятия", Icon: IcoCalendar, roles: ["admin"] },
  { id: "team", label: "Команда", Icon: IcoUsers, roles: ["admin"] },
  { id: "gallery", label: "Галерея", Icon: IcoImage, roles: ["admin"] },
  { id: "contacts", label: "Контакты", Icon: IcoPhone, roles: ["admin"] },
  { id: "analytics", label: "Статистика", Icon: IcoChart, roles: ["tech", "admin"] },
  { id: "accounts", label: "Аккаунты", Icon: IcoUsers, roles: ["tech"] },
  { id: "tech", label: "Тех. настройки", Icon: IcoGear, roles: ["tech"] },
  { id: "settings", label: "Настройки", Icon: IcoGear, roles: ["admin"] },
];

const TITLES: Record<AdminTab, string> = {
  overview: "Обзор",
  requests: "Заявки",
  events: "Мероприятия",
  team: "Команда",
  gallery: "Галерея",
  contacts: "Контакты",
  analytics: "Статистика",
  accounts: "Аккаунты",
  tech: "Технические настройки",
  settings: "Настройки",
};

export function AdminApp({ onExit }: { onExit: () => void }) {
  const [session, setSession] = useState<Session | null>(() => getSession());
  const [tab, setTab] = useState<AdminTab>(() => (getSession()?.role === "tech" ? "overview" : "overview"));
  const [drawer, setDrawer] = useState(false);
  const { requests, content } = useStore();
  const newCount = requests.filter((r) => r.status === "new").length;

  useEffect(() => {
    setDrawer(false);
  }, [tab]);

  useEffect(() => {
    // if role changed or session expired
    const fresh = getSession();
    if (!fresh) setSession(null);
  }, []);

  if (!session) {
    return (
      <AdminLogin
        onSuccess={(s) => {
          setSession(s);
          setTab(s.role === "tech" ? "overview" : "overview");
        }}
        onExit={onExit}
      />
    );
  }

  const visibleTabs = TABS.filter((t) => t.roles.includes(session.role));
  const safeTab = visibleTabs.some((t) => t.id === tab) ? tab : visibleTabs[0].id;

  const handleLogout = () => {
    logout();
    setSession(null);
  };

  const nav = (
    <>
      <nav className="mt-8 flex-1 space-y-1" aria-label="Разделы панели">
        {visibleTabs.map(({ id, label, Icon }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            aria-current={safeTab === id ? "page" : undefined}
            className={`group flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-[13.5px] font-semibold transition-all duration-300 ${
              safeTab === id ? "bg-lime-500 text-forest-950 shadow-[0_8px_24px_-12px_rgba(201,217,43,0.8)]" : "text-white/60 hover:bg-white/8 hover:text-white"
            }`}
          >
            <Icon width={18} height={18} />
            <span className="flex-1 text-left">{label}</span>
            {id === "requests" && newCount > 0 && (
              <span className={`min-w-5 rounded-full px-1.5 py-0.5 text-center text-[10px] font-bold ${safeTab === id ? "bg-forest-950 text-lime-400" : "bg-lime-500 text-forest-950"}`}>
                {newCount}
              </span>
            )}
          </button>
        ))}
      </nav>
      <div className="mt-6 space-y-3 border-t border-white/10 pt-5">
        <a href={content.vk.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 rounded-xl border border-white/10 px-3.5 py-2.5 text-[13px] font-semibold text-white/65 transition-colors hover:bg-white/8 hover:text-white">
          <VK width={17} height={17} /> Сообщество ВК <ArrowUpRight width={14} height={14} className="ml-auto" />
        </a>
        <button onClick={onExit} className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-[13px] font-semibold text-white/65 transition-colors hover:bg-white/8 hover:text-white">
          <ArrowUpRight width={17} height={17} className="rotate-180" /> На сайт
        </button>
        <div className="flex items-center gap-3 rounded-2xl bg-white/[0.06] px-3 py-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-lime-500 font-display text-sm font-bold text-forest-950">
            {session.role === "tech" ? "Т" : "А"}
          </span>
          <div className="min-w-0 flex-1">
            <div className="truncate text-[12px] font-bold text-white">{session.name}</div>
            <div className="truncate text-[10px] text-white/45">
              {session.role === "tech" ? "Технический администратор" : "Администратор"}
            </div>
          </div>
          <button onClick={handleLogout} aria-label="Выйти" title="Выйти" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white/45 transition-colors hover:bg-white/10 hover:text-white">
            <IcoLogout width={16} height={16} />
          </button>
        </div>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-cream-100 text-forest-950">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[264px] flex-col overflow-y-auto bg-forest-950 p-5 lg:flex">
        <a href="#/" onClick={(e) => { e.preventDefault(); onExit(); }} className="block px-1">
          <Logo light />
        </a>
        <div className="mt-5 flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-lime-500" />
          <span className="text-[10px] font-bold tracking-[0.14em] text-white/50 uppercase">
            {session.role === "tech" ? "Тех. панель" : "Панель редакции"}
          </span>
        </div>
        {nav}
      </aside>

      <div className={`fixed inset-0 z-50 lg:hidden ${drawer ? "" : "pointer-events-none"}`}>
        <div className={`absolute inset-0 bg-forest-950/60 backdrop-blur-sm transition-opacity duration-500 ${drawer ? "opacity-100" : "opacity-0"}`} onClick={() => setDrawer(false)} />
        <aside
          className={`absolute inset-y-0 left-0 flex w-[288px] max-w-[86vw] flex-col overflow-y-auto bg-forest-950 p-5 transition-transform duration-500 ease-out-expo ${drawer ? "translate-x-0" : "-translate-x-full"}`}
        >
          <div className="flex items-center justify-between">
            <Logo light />
            <button onClick={() => setDrawer(false)} aria-label="Закрыть меню" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white">
              <Close width={17} height={17} />
            </button>
          </div>
          {nav}
        </aside>
      </div>

      <div className="lg:pl-[264px]">
        <header className="sticky top-0 z-30 border-b border-forest-950/7 bg-cream-50/90 backdrop-blur-xl">
          <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <button onClick={() => setDrawer(true)} aria-label="Открыть меню" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-forest-950/10 bg-white lg:hidden">
                <IcoMenu width={19} height={19} />
              </button>
              <div className="min-w-0">
                <div className="text-[10px] font-bold tracking-[0.14em] text-forest-950/40 uppercase">
                  {session.role === "tech" ? "Технический администратор" : "Администратор сайта"}
                </div>
                <h1 className="truncate font-display text-lg font-semibold">{TITLES[safeTab]}</h1>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden items-center gap-2 rounded-full border border-forest-950/10 bg-white px-3 py-2 text-xs font-semibold text-forest-950/60 sm:flex">
                <span className="h-1.5 w-1.5 rounded-full bg-forest-600" /> {session.login}
              </span>
              <Btn onClick={onExit} variant="dark" size="sm" className="hidden sm:inline-flex">
                На сайт <ArrowUpRight width={14} height={14} />
              </Btn>
              <button onClick={handleLogout} aria-label="Выйти из панели" className="flex h-10 w-10 items-center justify-center rounded-full border border-forest-950/10 bg-white text-forest-950/55 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600">
                <IcoLogout width={17} height={17} />
              </button>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1240px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          {safeTab === "overview" && <Overview onNavigate={(t) => setTab(t as AdminTab)} session={session} />}
          {safeTab === "requests" && <RequestsView />}
          {safeTab === "events" && <EventsView />}
          {safeTab === "team" && <TeamView />}
          {safeTab === "gallery" && <GalleryView />}
          {safeTab === "contacts" && <ContactsView />}
          {safeTab === "analytics" && <AnalyticsView />}
          {safeTab === "accounts" && <AccountsView session={session} />}
          {safeTab === "tech" && <TechSettingsView session={session} />}
          {safeTab === "settings" && <SettingsView session={session} />}

          <footer className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-forest-950/8 pt-5 text-[11px] text-forest-950/40 sm:flex-row sm:items-center">
            <span className="inline-flex items-center gap-2">
              <LogoMark className="h-4 w-4" /> Медиацентр колледжа Университета Вернадского
            </span>
            <span>Аккаунт: {session.login}</span>
          </footer>
        </main>
      </div>
    </div>
  );
}
