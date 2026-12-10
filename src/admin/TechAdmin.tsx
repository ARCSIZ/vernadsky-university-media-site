import { useMemo, useState, type FormEvent } from "react";
import {
  createAdminAccount,
  deleteAccount,
  listAccounts,
  updateOwnPassword,
  validateLogin,
  validatePassword,
  type Session,
} from "../auth";
import { useStore } from "../store";
import {
  Btn,
  Card,
  Flash,
  IcoExternal,
  IcoLock,
  IcoTrash,
  IcoUsers,
  Modal,
  SectionHead,
  TextInput,
} from "./AdminUI";

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleString("ru-RU", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" });
  } catch {
    return iso;
  }
}

export function AccountsView({ session }: { session: Session }) {
  const [accounts, setAccounts] = useState(() => listAccounts());
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [flash, setFlash] = useState("");

  const refresh = () => setAccounts(listAccounts());

  const admins = useMemo(() => accounts.filter((a) => a.role === "admin"), [accounts]);
  const tech = useMemo(() => accounts.filter((a) => a.role === "tech"), [accounts]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    const loginErr = validateLogin(login);
    if (loginErr) return setError(loginErr);
    const passErr = validatePassword(password);
    if (passErr) return setError(passErr);
    if (!name.trim()) return setError("Введите имя администратора.");

    const res = await createAdminAccount(login, password, name);
    if (!res.ok) return setError(res.error || "Не удалось создать аккаунт.");
    setOpen(false);
    setName("");
    setLogin("");
    setPassword("");
    setFlash("Аккаунт администратора создан. Передайте логин и пароль администратору.");
    refresh();
  };

  const onDelete = (id: string) => {
    if (!window.confirm("Удалить этот аккаунт администратора?")) return;
    const res = deleteAccount(id);
    if (!res.ok) {
      setError(res.error || "Не удалось удалить аккаунт.");
      return;
    }
    setFlash("Аккаунт администратора удалён.");
    refresh();
  };

  return (
    <div>
      <SectionHead
        title="Аккаунты"
        text="Технический администратор управляет доступами. Здесь можно создать или удалить аккаунты администраторов сайта."
        action={<Btn variant="primary" onClick={() => { setError(""); setOpen(true); }}><IcoUsers width={16} height={16} /> Добавить администратора</Btn>}
      />
      {flash && <Flash message={flash} onClose={() => setFlash("")} />}
      {error && !open && <div className="mb-4"><Flash message={error} tone="error" onClose={() => setError("")} /></div>}

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-950 text-lime-400"><IcoLock width={18} height={18} /></span>
            <div>
              <h3 className="font-display text-lg font-semibold">Технический администратор</h3>
              <p className="text-xs text-forest-950/45">Управляет аккаунтами и техническими настройками</p>
            </div>
          </div>
          <div className="mt-5 space-y-3">
            {tech.map((a) => (
              <div key={a.id} className="flex items-center justify-between gap-3 rounded-2xl bg-cream-50 p-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{a.name}</span>
                    {a.id === session.accountId && <span className="rounded-full bg-lime-500/20 px-2 py-0.5 text-[10px] font-bold text-forest-800">Вы</span>}
                  </div>
                  <div className="mt-0.5 truncate text-sm text-forest-950/55">{a.login}</div>
                  <div className="mt-1 text-[11px] text-forest-950/40">Создан: {formatDate(a.createdAt)}</div>
                </div>
                <span className="shrink-0 rounded-full bg-forest-950 px-3 py-1 text-[11px] font-bold text-white">Tech</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-600/10 text-forest-700"><IcoUsers width={18} height={18} /></span>
              <div>
                <h3 className="font-display text-lg font-semibold">Администраторы сайта</h3>
                <p className="text-xs text-forest-950/45">Редактируют контент и структуру сайта</p>
              </div>
            </div>
            <span className="rounded-full bg-cream-100 px-3 py-1 text-xs font-bold text-forest-700">{admins.length}</span>
          </div>

          <div className="mt-5 space-y-3">
            {admins.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-forest-950/12 px-5 py-8 text-center">
                <p className="text-sm font-semibold text-forest-950">Администраторов пока нет</p>
                <p className="mt-1 text-xs leading-relaxed text-forest-950/50">Создайте аккаунт администратора, чтобы он мог редактировать новости, команду, галерею и контакты.</p>
              </div>
            ) : (
              admins.map((a) => (
                <div key={a.id} className="flex items-center justify-between gap-3 rounded-2xl bg-cream-50 p-4">
                  <div className="min-w-0">
                    <div className="font-semibold">{a.name}</div>
                    <div className="mt-0.5 truncate text-sm text-forest-950/55">{a.login}</div>
                    <div className="mt-1 text-[11px] text-forest-950/40">Создан: {formatDate(a.createdAt)}</div>
                  </div>
                  <button
                    onClick={() => onDelete(a.id)}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-red-200 text-red-600 transition-colors hover:bg-red-50"
                    aria-label={`Удалить аккаунт ${a.login}`}
                    title="Удалить аккаунт"
                  >
                    <IcoTrash width={16} height={16} />
                  </button>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Новый администратор">
        <form onSubmit={submit} className="space-y-4">
          <TextInput label="Имя" value={name} onChange={setName} placeholder="Например, Редактор медиацентра" />
          <TextInput label="Логин" value={login} onChange={setLogin} placeholder="Латиница, цифры, . _ @ -" autoComplete="off" />
          <TextInput label="Пароль" value={password} onChange={setPassword} type="password" placeholder="Минимум 8 символов" autoComplete="new-password" />
          {error && <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
          <div className="flex justify-end gap-2 border-t border-forest-950/8 pt-5">
            <Btn variant="ghost" onClick={() => setOpen(false)}>Отмена</Btn>
            <Btn variant="primary" type="submit">Создать аккаунт</Btn>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export function TechSettingsView({ session }: { session: Session }) {
  const { content, setMetrikaId } = useStore();
  const [metrika, setMetrika] = useState(content.metrikaId || "");
  const [flash, setFlash] = useState("");
  const [error, setError] = useState("");

  const [curPass, setCurPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [newPass2, setNewPass2] = useState("");
  const [passBusy, setPassBusy] = useState(false);

  const saveMetrika = () => {
    const clean = metrika.replace(/\D/g, "").slice(0, 20);
    setMetrika(clean);
    setMetrikaId(clean);
    setFlash(clean ? `ID счётчика Яндекс.Метрики сохранён: ${clean}.` : "ID счётчика Яндекс.Метрики удалён.");
  };

  const changePassword = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (newPass !== newPass2) return setError("Новые пароли не совпадают.");
    setPassBusy(true);
    const res = await updateOwnPassword(session.accountId, curPass, newPass);
    setPassBusy(false);
    if (!res.ok) return setError(res.error || "Не удалось изменить пароль.");
    setCurPass("");
    setNewPass("");
    setNewPass2("");
    setFlash("Пароль технического администратора обновлён.");
  };

  return (
    <div>
      <SectionHead title="Технические настройки" text="Технические параметры сайта. Этот раздел доступен только техническому администратору." />
      {flash && <Flash message={flash} onClose={() => setFlash("")} />}
      {error && <div className="mb-4"><Flash message={error} tone="error" onClose={() => setError("")} /></div>}

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-600/10 text-forest-700">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="M4 20V4M4 20h16"/><path d="M8 16v-5M12 16V7M16 16v-8M20 16v-3"/></svg>
            </span>
            <div>
              <h3 className="font-display text-lg font-semibold">Яндекс.Метрика</h3>
              <p className="text-xs text-forest-950/45">Счётчик посещений для всех посетителей сайта</p>
            </div>
          </div>
          <div className="mt-5">
            <TextInput
              label="ID счётчика"
              value={metrika}
              onChange={(v) => setMetrika(v.replace(/\D/g, ""))}
              placeholder="Например, 12345678"
              hint="Введите номер счётчика из Яндекс.Метрики. После сохранения счётчик будет подключён на сайте."
            />
            <div className="mt-4 flex flex-wrap gap-2">
              <Btn variant="dark" onClick={saveMetrika}>Сохранить ID</Btn>
              <Btn variant="ghost" href="https://metrika.yandex.ru/" target="_blank">
                Открыть Метрику <IcoExternal width={14} height={14} />
              </Btn>
            </div>
          </div>
          <div className="mt-5 rounded-xl bg-cream-50 p-3.5 text-xs leading-relaxed text-forest-950/55">
            Текущий статус: {content.metrikaId ? <span className="font-semibold text-forest-700">подключён счётчик №{content.metrikaId}</span> : <span className="font-semibold text-amber-700">счётчик не настроен</span>}.
            Встроенная статистика в панели считает визиты локально; Метрика даёт общую аналитику по всем посетителям.
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-600/10 text-forest-700"><IcoLock width={19} height={19} /></span>
            <div>
              <h3 className="font-display text-lg font-semibold">Пароль тех. администратора</h3>
              <p className="text-xs text-forest-950/45">Смена пароля текущего аккаунта</p>
            </div>
          </div>
          <form onSubmit={changePassword} className="mt-5 space-y-4">
            <TextInput label="Текущий пароль" type="password" value={curPass} onChange={setCurPass} autoComplete="current-password" />
            <TextInput label="Новый пароль" type="password" value={newPass} onChange={setNewPass} autoComplete="new-password" placeholder="Минимум 8 символов, буквы и цифры" />
            <TextInput label="Повторите новый пароль" type="password" value={newPass2} onChange={setNewPass2} autoComplete="new-password" />
            <Btn variant="dark" type="submit" disabled={passBusy}>{passBusy ? "Сохраняем…" : "Обновить пароль"}</Btn>
          </form>
        </Card>
      </div>

      <Card className="mt-4">
        <h3 className="font-display text-lg font-semibold">Техническая информация</h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Роль", value: "Технический администратор" },
            { label: "Логин", value: session.login },
            { label: "Аккаунтов в системе", value: String(listAccounts().length) },
            { label: "Версия хранилища", value: "v2 (college)" },
          ].map((item) => (
            <div key={item.label} className="rounded-xl bg-cream-50 p-3.5">
              <div className="text-[10px] font-bold tracking-wide text-forest-950/40 uppercase">{item.label}</div>
              <div className="mt-1 text-sm font-semibold break-words">{item.value}</div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs leading-relaxed text-forest-950/50">
          Для продакшн-развёртывания подключите серверную авторизацию и базу данных. Текущая версия хранит данные в браузере и подходит как панель управления на одном устройстве или как основа для серверной интеграции.
        </p>
      </Card>
    </div>
  );
}
