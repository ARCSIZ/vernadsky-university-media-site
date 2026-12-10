import { useMemo, useState } from "react";
import { NAV } from "../data";
import { useStore } from "../store";
import { Card, Kpi, SectionHead, StatusBadge, IcoCalendar, IcoChart, IcoGear, IcoImage, IcoInbox, IcoPlus, IcoUsers, Btn } from "./AdminUI";
import type { AdminTab } from "./AdminApp";
import type { Session } from "../auth";

const dayKey = (d: Date) => d.toISOString().slice(0, 10);

function buildDays(analyticsDays: Record<string, number>, n: number) {
  const out: { key: string; label: string; weekday: string; count: number }[] = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = dayKey(d);
    out.push({
      key,
      label: d.toLocaleDateString("ru-RU", { day: "2-digit", month: "2-digit" }),
      weekday: d.toLocaleDateString("ru-RU", { weekday: "short" }),
      count: analyticsDays[key] || 0,
    });
  }
  return out;
}

function Bars({ data, height = 190 }: { data: { key: string; label: string; count: number }[]; height?: number }) {
  const max = Math.max(1, ...data.map((d) => d.count));
  const [hover, setHover] = useState<number | null>(null);
  const today = dayKey(new Date());
  return (
    <div>
      <div className="flex items-baseline gap-2">
        <span className="font-display text-2xl font-semibold tabular-nums">{hover !== null ? data[hover].count : data.reduce((s, d) => s + d.count, 0)}</span>
        <span className="text-xs text-forest-950/45">{hover !== null ? data[hover].label : "за период"}</span>
      </div>
      <div className="mt-4 flex items-end gap-[2px] sm:gap-1" style={{ height }} role="img" aria-label="График посещений">
        {data.map((d, i) => {
          const h = d.count === 0 ? 2 : Math.max(6, Math.round((d.count / max) * (height - 22)));
          return (
            <button
              key={d.key}
              type="button"
              onMouseEnter={() => setHover(i)}
              onFocus={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              onBlur={() => setHover(null)}
              className="group relative flex h-full min-w-0 flex-1 flex-col items-center justify-end"
              aria-label={`${d.label}: ${d.count}`}
            >
              <span
                className={`w-full max-w-[26px] rounded-t-md transition-all duration-500 ${
                  hover === i ? "bg-forest-600" : d.key === today ? "bg-lime-500" : "bg-forest-600/25 group-hover:bg-forest-600/50"
                }`}
                style={{ height: `${h}px` }}
              />
            </button>
          );
        })}
      </div>
      <div className="mt-2 flex gap-[2px] sm:gap-1">
        {data.map((d, i) => (
          <span key={d.key} className="min-w-0 flex-1 text-center text-[9px] text-forest-950/35">
            {i % (data.length > 20 ? 5 : data.length > 10 ? 2 : 1) === 0 ? d.label.slice(0, 5) : ""}
          </span>
        ))}
      </div>
    </div>
  );
}

function greeting() {
  const h = new Date().getHours();
  if (h < 6) return "Доброй ночи";
  if (h < 12) return "Доброе утро";
  if (h < 18) return "Добрый день";
  return "Добрый вечер";
}

function formatEventDate(iso: string) {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("ru-RU", { day: "numeric", month: "short" });
}

export function Overview({ onNavigate, session }: { onNavigate: (t: AdminTab) => void; session?: Session }) {
  const { analytics, requests, content } = useStore();
  const isTech = session?.role === "tech";
  const days = useMemo(() => buildDays(analytics.days, 14), [analytics.days]);
  const today = analytics.days[dayKey(new Date())] || 0;
  const newRequests = requests.filter((r) => r.status === "new").length;
  const upcoming = content.events
    .filter((e) => e.published && e.date >= dayKey(new Date()))
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 3);
  const recent = requests.slice(0, 4);

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-2xl font-semibold sm:text-[1.9rem]">{greeting()}, {session?.name || "Администратор"}</h2>
          <p className="mt-1 text-sm text-forest-950/50">
            {new Date().toLocaleDateString("ru-RU", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Btn variant="ghost" size="sm" onClick={() => onNavigate("analytics")}>
            <IcoChart width={16} height={16} /> Статистика
          </Btn>
          {!isTech ? (
            <Btn variant="primary" size="sm" onClick={() => onNavigate("events")}>
              <IcoPlus width={16} height={16} /> Добавить событие
            </Btn>
          ) : (
            <Btn variant="primary" size="sm" onClick={() => onNavigate("accounts")}>
              <IcoUsers width={16} height={16} /> Аккаунты
            </Btn>
          )}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <Kpi label="Просмотры сайта" value={analytics.total.toLocaleString("ru-RU")} note={`${analytics.sessions.toLocaleString("ru-RU")} сессий`} icon={<IcoChart width={18} height={18} />} tone="dark" />
        <Kpi label="Сегодня" value={today} note="посещений за сегодня" icon={<IcoUsers width={18} height={18} />} />
        <Kpi label="Новые заявки" value={newRequests} note={`всего ${requests.length}`} icon={<IcoInbox width={18} height={18} />} tone={newRequests > 0 ? "lime" : "light"} />
        <Kpi label="В галерее" value={content.gallery.length} note="фотографий опубликовано" icon={<IcoImage width={18} height={18} />} />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <Card>
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-lg font-semibold">Посещения сайта</h3>
              <p className="text-xs text-forest-950/45">Последние 14 дней</p>
            </div>
            <button onClick={() => onNavigate("analytics")} className="text-xs font-bold text-forest-700 hover:text-forest-950">
              Подробнее →
            </button>
          </div>
          <Bars data={days} />
        </Card>

        <Card className="bg-forest-950 text-white">
          <h3 className="font-display text-lg font-semibold">Быстрые действия</h3>
          <p className="mt-1 text-xs text-white/45">{isTech ? "Техническое управление" : "Управление контентом сайта"}</p>
          <div className="mt-5 grid gap-2">
            {(isTech
              ? [
                  { label: "Управлять аккаунтами", icon: <IcoUsers width={17} height={17} />, tab: "accounts" as AdminTab },
                  { label: "Яндекс.Метрика", icon: <IcoChart width={17} height={17} />, tab: "tech" as AdminTab },
                  { label: "Статистика сайта", icon: <IcoChart width={17} height={17} />, tab: "analytics" as AdminTab },
                  { label: "Технические настройки", icon: <IcoGear width={17} height={17} />, tab: "tech" as AdminTab },
                ]
              : [
                  { label: "Опубликовать фото", icon: <IcoImage width={17} height={17} />, tab: "gallery" as AdminTab },
                  { label: "Изменить контакты", icon: <IcoPhoneIcon />, tab: "contacts" as AdminTab },
                  { label: "Редактировать команду", icon: <IcoUsers width={17} height={17} />, tab: "team" as AdminTab },
                  { label: "Открыть заявки", icon: <IcoInbox width={17} height={17} />, tab: "requests" as AdminTab },
                ]
            ).map((a) => (
              <button
                key={a.label}
                onClick={() => onNavigate(a.tab)}
                className="group flex items-center gap-3 rounded-xl border border-white/10 px-3.5 py-3 text-left text-[13px] font-semibold text-white/75 transition-colors hover:border-lime-500/40 hover:bg-white/5 hover:text-white"
              >
                <span className="text-lime-400">{a.icon}</span>
                {a.label}
                <span className="ml-auto text-white/25 transition-transform group-hover:translate-x-0.5">→</span>
              </button>
            ))}
          </div>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card>
          <div className="mb-4 flex items-center justify-between gap-3">
            <h3 className="font-display text-lg font-semibold">Последние заявки</h3>
            <button onClick={() => onNavigate("requests")} className="text-xs font-bold text-forest-700 hover:text-forest-950">
              Все заявки →
            </button>
          </div>
          {recent.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-forest-950/12 px-5 py-8 text-center text-sm text-forest-950/45">
              Новых заявок нет. Они появятся после отправки формы на сайте.
            </div>
          ) : (
            <ul className="divide-y divide-forest-950/6">
              {recent.map((r) => (
                <li key={r.id} className="flex items-start gap-3 py-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cream-100 font-display text-xs font-bold text-forest-700">
                    {r.name.slice(0, 1).toUpperCase()}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-sm font-bold">{r.name}</span>
                      <StatusBadge status={r.status} />
                    </div>
                    <div className="mt-0.5 truncate text-xs text-forest-950/50">
                      {r.topic} · {r.contact}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card>
          <div className="mb-4 flex items-center justify-between gap-3">
            <h3 className="font-display text-lg font-semibold">Ближайшие события</h3>
            <button onClick={() => onNavigate("events")} className="text-xs font-bold text-forest-700 hover:text-forest-950">
              Все события →
            </button>
          </div>
          {upcoming.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-forest-950/12 px-5 py-8 text-center text-sm text-forest-950/45">
              Нет запланированных событий. Добавьте мероприятие в разделе «Мероприятия».
            </div>
          ) : (
            <ul className="space-y-2">
              {upcoming.map((e) => (
                <li key={e.id} className="flex items-center gap-3 rounded-xl bg-cream-50 p-2.5">
                  <div className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-xl bg-white font-display text-[13px] font-bold ring-1 ring-forest-950/5">
                    {formatEventDate(e.date).split(" ")[0]}
                    <span className="text-[9px] font-sans font-semibold text-forest-950/45 uppercase">{formatEventDate(e.date).split(" ")[1]}</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold">{e.title}</div>
                    <div className="text-xs text-forest-950/45">
                      {e.time} · {e.place}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      <div className="mt-4 rounded-2xl border border-lime-500/25 bg-lime-500/10 p-4 text-[13px] leading-relaxed text-forest-950/70">
        <b className="font-bold text-forest-950">Демо-режим хранения.</b> Заявки и правки сохраняются в этом браузере
        (localStorage) и не передаются на сервер. Для общей базы посетителей подключите API/БД — инструкция в
        файле README-DEPLOY.md и разделе «Настройки».
      </div>
    </div>
  );
}

function IcoPhoneIcon() {
  return (
    <svg width={17} height={17} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
    </svg>
  );
}

export function AnalyticsView() {
  const { analytics, requests, content } = useStore();
  const [period, setPeriod] = useState(14);
  const days = useMemo(() => buildDays(analytics.days, period), [analytics.days, period]);
  const periodTotal = days.reduce((s, d) => s + d.count, 0);
  const daysWithData = days.filter((d) => d.count > 0).length;
  const avg = daysWithData ? (periodTotal / daysWithData).toFixed(1) : "0";

  const devices = Object.entries(analytics.devices).sort((a, b) => b[1] - a[1]);
  const sources = Object.entries(analytics.sources).sort((a, b) => b[1] - a[1]).slice(0, 6);
  const sections = Object.entries(analytics.sections).sort((a, b) => b[1] - a[1]);
  const maxSection = Math.max(1, ...sections.map((s) => s[1]));
  const sectionLabel = (id: string) => NAV.find((n) => n.id === id)?.label || id;

  return (
    <div>
      <SectionHead title="Статистика сайта" text="Просмотры, источники трафика и интересы аудитории медиацентра." />

      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <Kpi label={`Просмотры · ${period} дн.`} value={periodTotal} icon={<IcoChart width={18} height={18} />} tone="dark" note={`всего ${analytics.total}`} />
        <Kpi label="Сессии" value={analytics.sessions} icon={<IcoUsers width={18} height={18} />} note="уникальные визиты" />
        <Kpi label="В среднем в день" value={avg} icon={<IcoCalendar width={18} height={18} />} note="в активные дни" />
        <Kpi label="Заявки" value={requests.length} icon={<IcoInbox width={18} height={18} />} note={`${requests.filter((r) => r.status === "new").length} новых`} />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <Card>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-lg font-semibold">Динамика посещений</h3>
              <p className="text-xs text-forest-950/45">Кликните по столбцу, чтобы увидеть дату</p>
            </div>
            <div className="flex gap-1 rounded-full bg-cream-100 p-1">
              {[7, 14, 30].map((p) => (
                <button
                  key={p}
                  onClick={() => setPeriod(p)}
                  className={`rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${period === p ? "bg-forest-950 text-white" : "text-forest-950/55 hover:text-forest-950"}`}
                >
                  {p} дн.
                </button>
              ))}
            </div>
          </div>
          <Bars data={days} height={220} />
        </Card>

        <Card>
          <h3 className="font-display text-lg font-semibold">Устройства</h3>
          <p className="text-xs text-forest-950/45">Как читатели открывают сайт</p>
          <div className="mt-5 space-y-4">
            {devices.length === 0 && <p className="rounded-xl bg-cream-50 p-4 text-sm text-forest-950/45">Данные появятся после первых визитов.</p>}
            {devices.map(([name, count], i) => {
              const total = devices.reduce((s, [, c]) => s + c, 0);
              const pct = total ? Math.round((count / total) * 100) : 0;
              const colors = ["bg-forest-600", "bg-lime-500", "bg-forest-900"];
              return (
                <div key={name}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold">{name}</span>
                    <span className="text-forest-950/50">
                      {count} · {pct}%
                    </span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-cream-100">
                    <div className={`h-full rounded-full ${colors[i % colors.length]}`} style={{ width: `${Math.max(pct, count > 0 ? 3 : 0)}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-6 border-t border-forest-950/6 pt-4">
            <h4 className="text-xs font-bold tracking-wide text-forest-950/45 uppercase">Контент сайта</h4>
            <div className="mt-3 grid grid-cols-3 gap-2 text-center">
              {[
                { l: "События", v: content.events.length },
                { l: "Команда", v: content.team.length },
                { l: "Фото", v: content.gallery.length },
              ].map((x) => (
                <div key={x.l} className="rounded-xl bg-cream-50 p-2.5">
                  <div className="font-display text-lg font-semibold">{x.v}</div>
                  <div className="text-[10px] text-forest-950/45">{x.l}</div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card>
          <h3 className="font-display text-lg font-semibold">Источники трафика</h3>
          <p className="text-xs text-forest-950/45">Откуда приходят посетители</p>
          <div className="mt-4 divide-y divide-forest-950/6">
            {sources.length === 0 && <p className="rounded-xl bg-cream-50 p-4 text-sm text-forest-950/45">Пока только прямые заходы.</p>}
            {sources.map(([name, count]) => (
              <div key={name} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                <span className="flex min-w-0 items-center gap-2">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-cream-100 text-[10px] font-bold text-forest-700">
                    {name.slice(0, 2).toUpperCase()}
                  </span>
                  <span className="truncate">{name}</span>
                </span>
                <span className="font-semibold tabular-nums">{count}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="font-display text-lg font-semibold">Интерес к разделам</h3>
          <p className="text-xs text-forest-950/45">Просмотры секций сайта</p>
          <div className="mt-5 space-y-3.5">
            {sections.length === 0 && <p className="rounded-xl bg-cream-50 p-4 text-sm text-forest-950/45">Данные собираются во время просмотра сайта.</p>}
            {sections.map(([id, count]) => (
              <div key={id}>
                <div className="flex items-center justify-between text-sm">
                  <span>{sectionLabel(id)}</span>
                  <span className="text-forest-950/45">{count}</span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-cream-100">
                  <div className="h-full rounded-full bg-forest-600/70" style={{ width: `${Math.round((count / maxSection) * 100)}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="mt-4">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-display text-lg font-semibold">Подключить Яндекс.Метрику</h3>
            <p className="mt-1 max-w-xl text-sm leading-relaxed text-forest-950/55">
              Встроенная статистика хранится в браузере администратора. Для полноценной аналитики всех
              посетителей добавьте счётчик Метрики на сайт — рекламная сеть даст отчёты по источникам и целям.
            </p>
          </div>
          <Btn href="https://metrika.yandex.ru/" target="_blank" variant="ghost">
            Открыть Метрику →
          </Btn>
        </div>
      </Card>
    </div>
  );
}
