import { useMemo, useState } from "react";
import { CONTACTS_DEFAULT, GALLERY_CATEGORIES, VK_DEFAULT, type TeamMember } from "../data";
import { useStore, type GalleryItem, type MediaEvent, type MediaRequest, type MediaContacts, type RequestStatus, type VkSettings } from "../store";
import { fileToCompressedDataUrl, formatBytes, storageSize, uid } from "../utils/media";
import { Pin, Phone, Mail, VK, ArrowUpRight } from "../components/Icons";
import {
  Btn,
  Card,
  Empty,
  Flash,
  IcoCalendar,
  IcoEdit,
  IcoImage,
  IcoInbox,
  IcoPlus,
  IcoTrash,
  IcoUpload,
  IcoUsers,
  Kpi,
  Label,
  Modal,
  SearchInput,
  SectionHead,
  StatusBadge,
  TextArea,
  TextInput,
  Toggle,
} from "./AdminUI";

const CATS = GALLERY_CATEGORIES.filter((c) => c !== "Все");
const reqDate = (iso: string) => new Date(iso).toLocaleString("ru-RU", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" });
const eventDate = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("ru-RU", { day: "numeric", month: "long", weekday: "short" });
const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);

/* ------------------------------- requests ------------------------------ */

export function RequestsView() {
  const { requests, updateRequest, deleteRequest, addRequest } = useStore();
  const [filter, setFilter] = useState<"all" | RequestStatus>("all");
  const [q, setQ] = useState("");
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = requests.find((r) => r.id === activeId) || null;

  const list = useMemo(
    () =>
      requests.filter((r) => {
        const okFilter = filter === "all" || r.status === filter;
        const t = `${r.name} ${r.contact} ${r.topic} ${r.message}`.toLowerCase();
        return okFilter && t.includes(q.trim().toLowerCase());
      }),
    [requests, filter, q],
  );

  const counts = {
    all: requests.length,
    new: requests.filter((r) => r.status === "new").length,
    in_progress: requests.filter((r) => r.status === "in_progress").length,
    done: requests.filter((r) => r.status === "done").length,
  };

  return (
    <div>
      <SectionHead title="Заявки в медиацентр" text="Обращения с сайта: съёмки, интервью, аккредитация и вступление в команду." />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Kpi label="Всего заявок" value={counts.all} icon={<IcoInbox width={18} height={18} />} tone="dark" />
        {(["new", "in_progress", "done"] as RequestStatus[]).map((s) => (
          <Kpi
            key={s}
            label={s === "new" ? "Новые" : s === "in_progress" ? "В работе" : "Завершённые"}
            value={counts[s]}
            icon={<IcoInbox width={18} height={18} />}
            tone={s === "new" && counts.new > 0 ? "lime" : "light"}
          />
        ))}
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              ["all", "Все"],
              ["new", "Новые"],
              ["in_progress", "В работе"],
              ["done", "Завершённые"],
            ] as const
          ).map(([k, label]) => (
            <button
              key={k}
              onClick={() => setFilter(k)}
              className={`rounded-full px-3.5 py-2 text-[13px] font-bold transition-colors ${filter === k ? "bg-forest-950 text-white" : "bg-white text-forest-950/60 hover:text-forest-950"}`}
            >
              {label} <span className={filter === k ? "text-lime-400" : "text-forest-950/35"}>{counts[k]}</span>
            </button>
          ))}
        </div>
        <div className="sm:w-64">
          <SearchInput value={q} onChange={setQ} placeholder="Имя, тема или контакт" />
        </div>
      </div>

      {list.length === 0 ? (
        <div className="mt-5">
          <Empty
            icon={<IcoInbox />}
            title={requests.length === 0 ? "Заявок пока нет" : "Ничего не найдено"}
            text={
              requests.length === 0
                ? "Когда посетитель отправит форму «Связь с медиацентром», заявка появится здесь с темой обращения и контактом. Для проверки панели можно создать демонстрационную заявку."
                : "Попробуйте изменить фильтр или поисковый запрос."
            }
            action={
              requests.length === 0 ? (
                <Btn
                  variant="primary"
                  onClick={() =>
                    addRequest({
                      name: "Демо-посетитель",
                      contact: "demo@example.ru",
                      topic: "Съёмка / фотосессия",
                      message: "Здравствуйте! Хотим пригласить команду медиацентра на съёмку мероприятия. Это тестовая заявка для проверки панели.",
                    })
                  }
                >
                  <IcoPlus width={15} height={15} /> Создать демо-заявку
                </Btn>
              ) : undefined
            }
          />
        </div>
      ) : (
        <div className="mt-5 space-y-2.5">
          {list.map((r) => (
            <button
              key={r.id}
              onClick={() => setActiveId(r.id)}
              className="group flex w-full flex-col gap-3 rounded-2xl border border-forest-950/7 bg-white p-4 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-forest-600/25 hover:shadow-[0_16px_40px_-30px_rgba(4,23,12,.5)] sm:flex-row sm:items-center sm:gap-5"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest-600/10 font-display text-sm font-bold text-forest-800">
                {r.name.slice(0, 1).toUpperCase()}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold">{r.name}</span>
                  <StatusBadge status={r.status} />
                </div>
                <div className="mt-0.5 truncate text-[13px] text-forest-950/55">
                  {r.topic} · {r.message || "Без сообщения"}
                </div>
              </div>
              <div className="flex items-center justify-between gap-4 sm:block sm:text-right">
                <div className="text-xs text-forest-950/45">{reqDate(r.createdAt)}</div>
                <div className="mt-0.5 hidden text-xs text-forest-950/45 sm:block">{r.contact}</div>
              </div>
              <span className="hidden text-forest-950/25 transition-transform group-hover:translate-x-0.5 sm:block">→</span>
            </button>
          ))}
        </div>
      )}

      <RequestModal request={active} onClose={() => setActiveId(null)} onStatus={(id, status) => updateRequest(id, { status })} onDelete={(id) => { deleteRequest(id); setActiveId(null); }} />
    </div>
  );
}

function RequestModal({
  request,
  onClose,
  onStatus,
  onDelete,
}: {
  request: MediaRequest | null;
  onClose: () => void;
  onStatus: (id: string, s: RequestStatus) => void;
  onDelete: (id: string) => void;
}) {
  const [confirm, setConfirm] = useState(false);
  if (!request) return null;
  return (
    <Modal open={!!request} onClose={onClose} title={`Заявка ${request.id}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="font-display text-xl font-semibold">{request.name}</div>
          <div className="mt-1 text-sm text-forest-950/50">{reqDate(request.createdAt)}</div>
        </div>
        <StatusBadge status={request.status} />
      </div>

      <div className="mt-5 grid gap-2 sm:grid-cols-2">
        <div className="rounded-xl bg-cream-50 p-3.5">
          <div className="text-[10px] font-bold tracking-wide text-forest-950/40 uppercase">Тема</div>
          <div className="mt-1 text-sm font-semibold">{request.topic}</div>
        </div>
        <div className="rounded-xl bg-cream-50 p-3.5">
          <div className="text-[10px] font-bold tracking-wide text-forest-950/40 uppercase">Контакт</div>
          <a
            href={isEmail(request.contact) ? `mailto:${request.contact}` : `tel:${request.contact.replace(/[^\d+]/g, "")}`}
            className="mt-1 block truncate text-sm font-semibold text-forest-700 hover:underline"
          >
            {request.contact}
          </a>
        </div>
      </div>

      <div className="mt-3 rounded-xl bg-cream-50 p-3.5">
        <div className="text-[10px] font-bold tracking-wide text-forest-950/40 uppercase">Сообщение</div>
        <p className="mt-1.5 text-sm leading-relaxed whitespace-pre-wrap text-forest-950/75">{request.message || "Посетитель не оставил сообщение."}</p>
      </div>

      <Label>Статус заявки</Label>
      <div className="grid grid-cols-3 gap-2">
        {(
          [
            ["new", "Новая"],
            ["in_progress", "В работе"],
            ["done", "Завершена"],
          ] as const
        ).map(([s, l]) => (
          <button
            key={s}
            onClick={() => onStatus(request.id, s)}
            className={`rounded-xl border px-2 py-2.5 text-[13px] font-semibold transition-colors ${
              request.status === s ? "border-forest-600 bg-forest-600 text-white" : "border-forest-950/12 hover:bg-cream-50"
            }`}
          >
            {l}
          </button>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-forest-950/8 pt-5">
        {confirm ? (
          <div className="flex items-center gap-2">
            <span className="text-xs text-forest-950/55">Удалить безвозвратно?</span>
            <Btn variant="danger" size="sm" onClick={() => onDelete(request.id)}>Да, удалить</Btn>
            <Btn variant="ghost" size="sm" onClick={() => setConfirm(false)}>Отмена</Btn>
          </div>
        ) : (
          <Btn variant="danger" size="sm" onClick={() => setConfirm(true)}>
            <IcoTrash width={15} height={15} /> Удалить
          </Btn>
        )}
        <Btn variant="dark" onClick={onClose}>Готово</Btn>
      </div>
    </Modal>
  );
}

/* -------------------------------- events ------------------------------- */

export function EventsView() {
  const { content, setEvents } = useStore();
  const [editing, setEditing] = useState<MediaEvent | null>(null);
  const [flash, setFlash] = useState("");

  const events = content.events.slice().sort((a, b) => a.date.localeCompare(b.date));

  const save = (e: MediaEvent) => {
    const exists = content.events.some((x) => x.id === e.id);
    setEvents(exists ? content.events.map((x) => (x.id === e.id ? e : x)) : [...content.events, e]);
    setEditing(null);
    setFlash(exists ? "Событие обновлено — изменения уже на сайте." : "Событие добавлено и опубликовано.");
  };

  const remove = (id: string) => {
    if (!window.confirm("Удалить это событие с сайта?")) return;
    setEvents(content.events.filter((e) => e.id !== id));
    setFlash("Событие удалено.");
  };

  return (
    <div>
      <SectionHead
        title="Мероприятия"
        text="События медиацентра и университета. Опубликованные события сразу отображаются в разделе «Новости и события»."
        action={
          <Btn variant="primary" onClick={() => setEditing({ id: uid(), title: "", date: new Date().toISOString().slice(0, 10), time: "12:00", place: "", type: "Медиацентр", description: "", published: true })}>
            <IcoPlus width={16} height={16} /> Добавить событие
          </Btn>
        }
      />
      {flash && <Flash message={flash} onClose={() => setFlash("")} />}

      {events.length === 0 ? (
        <Empty icon={<IcoCalendar />} title="Событий пока нет" text="Добавьте первое мероприятие — оно появится в ленте событий на сайте." />
      ) : (
        <div className="space-y-2.5">
          {events.map((e) => (
            <Card key={e.id} className="!p-4 sm:!p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl bg-cream-100 transition-colors">
                  <span className="font-display text-xl font-semibold">{new Date(e.date + "T00:00").getDate()}</span>
                  <span className="text-[10px] font-semibold text-forest-950/50 capitalize">{new Date(e.date + "T00:00").toLocaleDateString("ru-RU", { month: "short" })}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-forest-600/8 px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-forest-700 uppercase">{e.type || "Событие"}</span>
                    <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${e.published ? "bg-lime-500/20 text-forest-800" : "bg-forest-950/6 text-forest-950/45"}`}>
                      {e.published ? "Опубликовано" : "Скрыто"}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-semibold">{e.title}</h3>
                  <div className="mt-1 flex flex-wrap gap-x-4 gap-y-0.5 text-xs text-forest-950/50">
                    <span>{eventDate(e.date)} · {e.time}</span>
                    <span>{e.place}</span>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button onClick={() => setEditing(e)} className="flex h-9 w-9 items-center justify-center rounded-full border border-forest-950/10 text-forest-950/60 transition-colors hover:border-forest-600 hover:bg-forest-600/5 hover:text-forest-800" aria-label={`Редактировать ${e.title}`}>
                    <IcoEdit width={16} height={16} />
                  </button>
                  <button onClick={() => remove(e.id)} className="flex h-9 w-9 items-center justify-center rounded-full border border-forest-950/10 text-forest-950/60 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600" aria-label={`Удалить ${e.title}`}>
                    <IcoTrash width={16} height={16} />
                  </button>
                  <Toggle checked={e.published} onChange={(v) => setEvents(content.events.map((x) => (x.id === e.id ? { ...x, published: v } : x)))} label="Показывать" />
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {editing && <EventForm initial={editing} onSave={save} onCancel={() => setEditing(null)} />}
    </div>
  );
}

function EventForm({ initial, onSave, onCancel }: { initial: MediaEvent; onSave: (e: MediaEvent) => void; onCancel: () => void }) {
  const [form, setForm] = useState<MediaEvent>(initial);
  const [error, setError] = useState("");
  const set = (patch: Partial<MediaEvent>) => setForm((f) => ({ ...f, ...patch }));

  const submit = () => {
    if (!form.title.trim()) return setError("Укажите название события");
    if (!form.date) return setError("Укажите дату");
    setError("");
    onSave({ ...form, title: form.title.trim(), place: form.place.trim() || "Уточняется" });
  };

  return (
    <Modal open onClose={onCancel} title={initial.title ? "Редактировать событие" : "Новое событие"} wide>
      <div className="grid gap-4 sm:grid-cols-[1.6fr_1fr]">
        <TextInput label="Название" value={form.title} onChange={(v) => set({ title: v })} placeholder="Например, мастер-класс по видеосъёмке" />
        <TextInput label="Тип события" value={form.type} onChange={(v) => set({ type: v })} placeholder="Обучение / Проект" />
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <TextInput label="Дата" type="date" value={form.date} onChange={(v) => set({ date: v })} />
        <TextInput label="Время" type="time" value={form.time} onChange={(v) => set({ time: v })} />
        <TextInput label="Место" value={form.place} onChange={(v) => set({ place: v })} placeholder="Аудитория или ссылка" />
      </div>
      <div className="mt-4">
        <TextArea label="Описание" value={form.description} onChange={(v) => set({ description: v })} rows={3} placeholder="Коротко о программе события" />
      </div>
      <div className="mt-4">
        <Toggle checked={form.published} onChange={(v) => set({ published: v })} label="Опубликовать на сайте" />
      </div>
      {error && <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}
      <div className="mt-6 flex justify-end gap-2 border-t border-forest-950/8 pt-5">
        <Btn variant="ghost" onClick={onCancel}>Отмена</Btn>
        <Btn variant="primary" onClick={submit}>Сохранить событие</Btn>
      </div>
    </Modal>
  );
}

/* --------------------------------- team -------------------------------- */

export function TeamView() {
  const { content, setTeam } = useStore();
  const [editing, setEditing] = useState<TeamMember | null>(null);
  const [flash, setFlash] = useState("");

  const save = (m: TeamMember) => {
    const exists = content.team.some((x) => x.id === m.id);
    setTeam(exists ? content.team.map((x) => (x.id === m.id ? m : x)) : [...content.team, m]);
    setEditing(null);
    setFlash(exists ? "Карточка участника обновлена." : "Участник добавлен в команду.");
  };

  const remove = (id: string) => {
    if (!window.confirm("Удалить участника из команды?")) return;
    setTeam(content.team.filter((m) => m.id !== id));
    setFlash("Участник удалён.");
  };

  return (
    <div>
      <SectionHead
        title="Наша команда"
        text="Карточки на сайте идут парами: первый участник — руководитель, второй — заместитель. Меняйте порядок стрелками, фото можно загрузить позже."
        action={
          <Btn variant="primary" onClick={() => setEditing({ id: uid(), name: "", role: "", badge: "Команда", bio: "", photo: "" })}>
            <IcoPlus width={16} height={16} /> Добавить участника
          </Btn>
        }
      />
      {flash && <Flash message={flash} onClose={() => setFlash("")} />}
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {content.team.map((m, i) => (
          <Card key={m.id} className="flex flex-col !p-4">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-forest-950">
              {m.photo ? (
                <img src={m.photo} alt={m.name} className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-white/40">
                  <IcoUsers width={30} height={30} />
                  <span className="text-[11px]">Фото не загружено</span>
                </div>
              )}
              <span className="absolute top-2.5 left-2.5 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold text-forest-950 backdrop-blur">
                {m.badge || (m.vacancy ? "Вакансия" : "Команда")}
              </span>
              {i < 2 && <span className="absolute top-2.5 right-2.5 flex h-6 w-6 items-center justify-center rounded-full bg-lime-500 text-[11px] font-bold text-forest-950">{i + 1}</span>}
            </div>
            <div className="mt-3 flex-1">
              <h3 className="text-sm font-bold">{m.name || "Без имени"}</h3>
              <p className="mt-0.5 text-xs text-forest-700">{m.role || "Должность не указана"}</p>
              <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-forest-950/45">{m.bio}</p>
            </div>
            <div className="mt-3 flex items-center gap-2 border-t border-forest-950/6 pt-3">
              <Btn size="sm" variant="soft" onClick={() => setEditing(m)} className="flex-1">
                <IcoEdit width={14} height={14} /> Изменить
              </Btn>
              <button
                onClick={() => {
                  if (i === 0) return;
                  const list = content.team.slice();
                  [list[i - 1], list[i]] = [list[i], list[i - 1]];
                  setTeam(list);
                }}
                disabled={i === 0}
                aria-label="Переместить выше"
                title="Переместить выше"
                className="flex h-8 w-8 items-center justify-center rounded-full text-forest-950/40 hover:bg-cream-100 hover:text-forest-950 disabled:opacity-25"
              >
                ↑
              </button>
              <button
                onClick={() => {
                  if (i === content.team.length - 1) return;
                  const list = content.team.slice();
                  [list[i + 1], list[i]] = [list[i], list[i + 1]];
                  setTeam(list);
                }}
                disabled={i === content.team.length - 1}
                aria-label="Переместить ниже"
                title="Переместить ниже"
                className="flex h-8 w-8 items-center justify-center rounded-full text-forest-950/40 hover:bg-cream-100 hover:text-forest-950 disabled:opacity-25"
              >
                ↓
              </button>
              <button onClick={() => remove(m.id)} aria-label="Удалить" className="flex h-8 w-8 items-center justify-center rounded-full text-forest-950/40 hover:bg-red-50 hover:text-red-600">
                <IcoTrash width={15} height={15} />
              </button>
            </div>
          </Card>
        ))}
      </div>

      {editing && <MemberForm initial={editing} onSave={save} onCancel={() => setEditing(null)} />}
    </div>
  );
}

function MemberForm({ initial, onSave, onCancel }: { initial: TeamMember; onSave: (m: TeamMember) => void; onCancel: () => void }) {
  const [form, setForm] = useState<TeamMember>(initial);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (patch: Partial<TeamMember>) => setForm((f) => ({ ...f, ...patch }));

  const upload = async (file?: File) => {
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      const photo = await fileToCompressedDataUrl(file, 900, 0.78);
      set({ photo, vacancy: false });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Не удалось загрузить фото");
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal open onClose={onCancel} title={initial.name ? "Редактировать участника" : "Новый участник"} wide>
      <div className="grid gap-5 sm:grid-cols-[200px_1fr]">
        <div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-forest-950">
            {form.photo ? <img src={form.photo} alt="" className="h-full w-full object-cover" /> : <div className="flex h-full flex-col items-center justify-center gap-2 text-white/40"><IcoUsers width={30} height={30} /><span className="text-[11px]">Заглушка на сайте</span></div>}
          </div>
          <label className="mt-2 flex cursor-pointer items-center justify-center gap-2 rounded-full bg-forest-950 px-3 py-2.5 text-xs font-bold text-white transition-colors hover:bg-forest-800">
            <IcoUpload width={15} height={15} /> {busy ? "Загрузка…" : "Загрузить фото"}
            <input type="file" accept="image/*" className="sr-only" disabled={busy} onChange={(e) => upload(e.target.files?.[0])} />
          </label>
          {form.photo && <button onClick={() => set({ photo: "" })} className="mt-2 w-full text-center text-xs text-red-600">Убрать фото</button>}
        </div>
        <div className="space-y-4">
          <TextInput label="Имя и фамилия" value={form.name} onChange={(v) => set({ name: v })} placeholder="Бакунц Арина" />
          <TextInput label="Должность" value={form.role} onChange={(v) => set({ role: v })} placeholder="Пресс-секретарь медиацентра" />
          <div className="grid grid-cols-2 gap-3">
            <TextInput label="Бейдж" value={form.badge} onChange={(v) => set({ badge: v })} placeholder="Руководитель" />
            <div>
              <Label>Статус</Label>
              <button onClick={() => set({ vacancy: !form.vacancy })} className={`w-full rounded-xl border px-3 py-2.5 text-sm font-semibold ${form.vacancy ? "border-amber-200 bg-amber-50 text-amber-800" : "border-forest-950/12 bg-cream-50"}`}>
                {form.vacancy ? "Вакансия" : "Сотрудник"}
              </button>
            </div>
          </div>
          <TextArea label="О сотруднике" value={form.bio} onChange={(v) => set({ bio: v })} rows={3} placeholder="Чем занимается в медиацентре" />
        </div>
      </div>
      {error && <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}
      <div className="mt-6 flex justify-end gap-2 border-t border-forest-950/8 pt-5">
        <Btn variant="ghost" onClick={onCancel}>Отмена</Btn>
        <Btn
          variant="primary"
          onClick={() => {
            if (!form.name.trim() || !form.role.trim()) return setError("Заполните имя и должность");
            onSave({ ...form, name: form.name.trim(), role: form.role.trim() });
          }}
        >
          Сохранить
        </Btn>
      </div>
    </Modal>
  );
}

/* -------------------------------- gallery ------------------------------ */

export function GalleryView() {
  const { content, setGallery, storageError } = useStore();
  const [category, setCategory] = useState<string>(CATS[0]);
  const [editing, setEditing] = useState<GalleryItem | null>(null);
  const [flash, setFlash] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const used = formatBytes(storageSize());

  const upload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setBusy(true);
    setError("");
    const items: GalleryItem[] = [];
    try {
      for (const file of Array.from(files)) {
        const src = await fileToCompressedDataUrl(file, 1600, 0.8);
        items.push({
          id: uid(),
          src,
          caption: file.name.replace(/\.[^.]+$/, "").replace(/[-_]/g, " "),
          category,
          tall: Math.random() > 0.6,
        });
      }
      const estimated = storageSize() + items.reduce((sum, it) => sum + it.src.length * 2, 0);
      if (estimated > 4.3 * 1024 * 1024) {
        throw new Error("Недостаточно места в хранилище браузера. Удалите часть фотографий или загрузите изображения меньшего размера.");
      }
      setGallery([...items, ...content.gallery]);
      setFlash(`Загружено фотографий: ${items.length}. Они уже на сайте.`);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Не удалось загрузить изображения");
    } finally {
      setBusy(false);
    }
  };

  const save = (item: GalleryItem) => {
    setGallery(content.gallery.map((g) => (g.id === item.id ? item : g)));
    setEditing(null);
    setFlash("Фотография обновлена.");
  };

  const remove = (id: string) => {
    if (!window.confirm("Удалить фотографию из галереи?")) return;
    setGallery(content.gallery.filter((g) => g.id !== id));
    setFlash("Фотография удалена.");
  };

  return (
    <div>
      <SectionHead
        title="Галерея"
        text="Загружайте фотографии в галерею сайта. Сейчас она пуста — добавьте первые кадры, и они появятся в разделе «Галерея»."
        action={
          <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-lime-500 px-5 py-2.5 text-sm font-bold text-forest-950 transition-colors hover:bg-lime-400">
            <IcoUpload width={16} height={16} /> {busy ? "Загружаем…" : "Загрузить фото"}
            <input type="file" accept="image/*" multiple className="sr-only" disabled={busy} onChange={(e) => upload(e.target.files)} />
          </label>
        }
      />
      {flash && <Flash message={flash} onClose={() => setFlash("")} />}
      {(error || storageError) && <div className="mb-4"><Flash message={error || storageError} tone="error" onClose={() => setError("")} /></div>}

      <div className="mb-4 flex flex-col gap-3 rounded-2xl border border-forest-950/7 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold tracking-wide text-forest-950/45 uppercase">Категория загрузки:</span>
          {CATS.map((c) => (
            <button key={c} onClick={() => setCategory(c)} className={`rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${category === c ? "bg-forest-950 text-white" : "bg-cream-100 text-forest-950/60"}`}>
              {c}
            </button>
          ))}
        </div>
        <div className="text-[11px] text-forest-950/40">
          Хранилище: {used} · изображения сжимаются автоматически
        </div>
      </div>

      {content.gallery.length === 0 ? (
        <label className="flex cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed border-forest-950/12 bg-white/60 px-6 py-16 text-center transition-colors hover:border-forest-600/40 hover:bg-white">
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-forest-950 text-lime-400"><IcoImage width={28} height={28} /></span>
          <h3 className="mt-4 font-display text-lg font-semibold">В галерее пока нет фотографий</h3>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-forest-950/50">
            Нажмите, чтобы выбрать файлы, или перетащите изображения. Фото сразу появятся на сайте в разделе
            «Галерея». За один раз можно выбрать несколько.
          </p>
          <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-lime-500 px-5 py-2.5 text-sm font-bold text-forest-950"><IcoUpload width={16} height={16} /> Выбрать фотографии</span>
          <input type="file" accept="image/*" multiple className="sr-only" disabled={busy} onChange={(e) => upload(e.target.files)} />
        </label>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {content.gallery.map((g) => (
            <Card key={g.id} className="group overflow-hidden !p-2.5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-cream-100">
                <img src={g.src} alt={g.caption} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <span className="absolute top-2 left-2 rounded-full bg-forest-950/75 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur">{g.category}</span>
              </div>
              <div className="px-1 pt-2.5">
                <div className="truncate text-[13px] font-semibold">{g.caption || "Без названия"}</div>
                <div className="mt-2 flex items-center justify-between">
                  <button onClick={() => setEditing(g)} className="inline-flex items-center gap-1.5 text-xs font-bold text-forest-700 hover:text-forest-950">
                    <IcoEdit width={13} height={13} /> Изменить
                  </button>
                  <button onClick={() => remove(g.id)} aria-label="Удалить фото" className="flex h-7 w-7 items-center justify-center rounded-full text-forest-950/35 hover:bg-red-50 hover:text-red-600">
                    <IcoTrash width={14} height={14} />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {editing && (
        <Modal open onClose={() => setEditing(null)} title="Редактировать фотографию">
          <img src={editing.src} alt="" className="max-h-56 w-full rounded-2xl object-cover" />
          <div className="mt-4 space-y-4">
            <TextInput label="Подпись" value={editing.caption} onChange={(v) => setEditing({ ...editing, caption: v })} />
            <div>
              <Label>Категория</Label>
              <div className="flex flex-wrap gap-2">
                {CATS.map((c) => (
                  <button key={c} onClick={() => setEditing({ ...editing, category: c })} className={`rounded-full px-3 py-1.5 text-xs font-bold ${editing.category === c ? "bg-forest-950 text-white" : "bg-cream-100 text-forest-950/60"}`}>
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <Toggle checked={!!editing.tall} onChange={(v) => setEditing({ ...editing, tall: v })} label="Вертикальная ориентация (высокая карточка)" />
          </div>
          <div className="mt-6 flex justify-end gap-2 border-t border-forest-950/8 pt-5">
            <Btn variant="ghost" onClick={() => setEditing(null)}>Отмена</Btn>
            <Btn variant="primary" onClick={() => save(editing)}>Сохранить</Btn>
          </div>
        </Modal>
      )}
    </div>
  );
}

/* -------------------------------- contacts ----------------------------- */

export function ContactsView() {
  const { content, setContacts, setVk } = useStore();
  const [contacts, setLocalContacts] = useState<MediaContacts>(content.contacts);
  const [vk, setLocalVk] = useState<VkSettings>(content.vk);
  const [flash, setFlash] = useState("");

  const save = () => {
    setContacts({
      ...contacts,
      phone: contacts.phone.trim(),
      email: contacts.email.trim(),
      address: contacts.address.trim(),
      hours: contacts.hours.trim(),
    });
    setVk({ ...vk, url: vk.url.trim(), groupId: vk.groupId.trim(), title: vk.title.trim(), handle: vk.handle.trim() });
    setFlash("Контакты обновлены. Изменения уже отображаются на сайте.");
  };

  return (
    <div>
      <SectionHead
        title="Контакты медиацентра"
        text="Эти данные выводятся в шапке, контактном разделе и подвале сайта. Контакты можно изменить в любой момент."
        action={<Btn variant="primary" onClick={save}>Сохранить изменения</Btn>}
      />
      {flash && <Flash message={flash} onClose={() => setFlash("")} />}

      <div className="grid gap-4 lg:grid-cols-[1.45fr_1fr]">
        <div className="space-y-4">
          <Card>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-600/10 text-forest-700"><Phone width={18} height={18} /></span>
              <div>
                <h3 className="font-display text-lg font-semibold">Основные контакты</h3>
                <p className="text-xs text-forest-950/45">Телефон, почта, адрес и часы работы</p>
              </div>
            </div>
            <div className="mt-5 space-y-4">
              <TextInput label="Телефон медиацентра" value={contacts.phone} onChange={(v) => setLocalContacts({ ...contacts, phone: v })} placeholder="+7 (495) 000-00-00" hint="Показывается в шапке и контактах. Оставьте пустым — на сайте будет «Телефон уточняется»." />
              <TextInput label="Электронная почта" type="email" value={contacts.email} onChange={(v) => setLocalContacts({ ...contacts, email: v })} placeholder="media@rgunh.ru" hint="Поле можно заполнить позже — на сайте отобразится «Будет добавлена позже»." />
              <TextInput label="Адрес" value={contacts.address} onChange={(v) => setLocalContacts({ ...contacts, address: v })} placeholder="Город, улица, дом" />
              <div className="grid gap-4 sm:grid-cols-2">
                <TextInput label="Часы работы" value={contacts.hours} onChange={(v) => setLocalContacts({ ...contacts, hours: v })} placeholder="Пн–Пт: 10:00–19:00" />
                <TextInput label="Telegram (ссылка)" value={contacts.telegram} onChange={(v) => setLocalContacts({ ...contacts, telegram: v })} placeholder="https://t.me/..." />
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0077FF]/10 text-[#0077FF]"><VK width={20} height={20} /></span>
              <div>
                <h3 className="font-display text-lg font-semibold">Сообщество ВКонтакте</h3>
                <p className="text-xs text-forest-950/45">Лента новостей и ссылки на сайте</p>
              </div>
            </div>
            <div className="mt-5 space-y-4">
              <TextInput label="Ссылка на сообщество" value={vk.url} onChange={(v) => setLocalVk({ ...vk, url: v })} placeholder="https://vk.ru/sporgunh" />
              <div className="grid gap-4 sm:grid-cols-2">
                <TextInput label="ID сообщества" value={vk.groupId} onChange={(v) => setLocalVk({ ...vk, groupId: v.replace(/\D/g, "") })} placeholder="236694902" hint="Числовой ID нужен для встроенной ленты ВК. Group ID = 236694902." />
                <TextInput label="Никнейм" value={vk.handle} onChange={(v) => setLocalVk({ ...vk, handle: v })} placeholder="@sporgunh" />
              </div>
              <TextInput label="Название сообщества" value={vk.title} onChange={(v) => setLocalVk({ ...vk, title: v })} placeholder="Наше сообщество ВКонтакте" />
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <h3 className="font-display text-lg font-semibold">Предпросмотр на сайте</h3>
            <div className="mt-4 space-y-2.5">
              {[
                { icon: <Phone width={15} height={15} />, label: "Медиацентр", value: contacts.phone || "Телефон уточняется" },
                { icon: <Mail width={15} height={15} />, label: "Почта", value: contacts.email || "Будет добавлена позже" },
                { icon: <Pin width={15} height={15} />, label: "Адрес", value: contacts.address || "Не указан" },
                { icon: <IcoCalendar width={15} height={15} />, label: "Часы работы", value: contacts.hours || "Не указаны" },
              ].map((row) => (
                <div key={row.label} className="rounded-xl bg-cream-50 p-3">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-wide text-forest-950/40 uppercase">{row.icon}{row.label}</div>
                  <div className="mt-1 text-[13px] leading-snug font-semibold break-words">{row.value}</div>
                </div>
              ))}
              <a href={vk.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between rounded-xl bg-[#0077FF]/8 p-3 text-[13px] font-semibold text-[#0058be]">
                <span className="flex items-center gap-2"><VK width={16} height={16} /> {vk.handle}</span>
                <ArrowUpRight width={14} height={14} />
              </a>
            </div>
          </Card>

          <Card>
            <h3 className="text-sm font-bold">Быстрый сброс</h3>
            <p className="mt-1 text-xs leading-relaxed text-forest-950/50">Вернуть поля к значениям по умолчанию. Изменения применятся только после сохранения.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Btn size="sm" variant="ghost" onClick={() => { setLocalContacts(CONTACTS_DEFAULT); setLocalVk(VK_DEFAULT); }}>Сбросить поля</Btn>
              <Btn size="sm" variant="dark" onClick={save}>Сохранить</Btn>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
