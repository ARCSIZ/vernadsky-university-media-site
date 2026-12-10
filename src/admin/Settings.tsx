import { useState, type FormEvent } from "react";
import { updateOwnPassword, type Session } from "../auth";
import { useStore } from "../store";
import { downloadJson, formatBytes, storageSize } from "../utils/media";
import { Btn, Card, Flash, IcoLock, SectionHead, TextInput } from "./AdminUI";

export function SettingsView({ session }: { session: Session }) {
  const { content, requests, analytics, resetContent, setGallery } = useStore();
  const [flash, setFlash] = useState("");
  const [error, setError] = useState("");

  const [curPass, setCurPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [newPass2, setNewPass2] = useState("");
  const [busy, setBusy] = useState(false);

  const changePassword = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (newPass !== newPass2) return setError("Новые пароли не совпадают.");
    setBusy(true);
    const res = await updateOwnPassword(session.accountId, curPass, newPass);
    setBusy(false);
    if (!res.ok) return setError(res.error || "Не удалось изменить пароль.");
    setCurPass("");
    setNewPass("");
    setNewPass2("");
    setFlash("Пароль обновлён.");
  };

  const exportData = () => {
    downloadJson(`college-media-backup-${new Date().toISOString().slice(0, 10)}.json`, {
      exportedAt: new Date().toISOString(),
      content,
      requests,
      analytics,
    });
    setFlash("Резервная копия скачана в формате JSON.");
  };

  const reset = (what: "content" | "gallery") => {
    if (!window.confirm(what === "content" ? "Вернуть контакты, команду, статистику и настройки к начальному состоянию?" : "Удалить все фотографии из галереи?")) return;
    if (what === "content") resetContent();
    else setGallery([]);
    setFlash("Изменения применены.");
  };

  return (
    <div>
      <SectionHead title="Настройки" text="Личные настройки аккаунта и управление данными сайта." />
      {flash && <Flash message={flash} onClose={() => setFlash("")} />}
      {error && <div className="mb-4"><Flash message={error} tone="error" onClose={() => setError("")} /></div>}

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-600/10 text-forest-700"><IcoLock width={19} height={19} /></span>
            <div>
              <h3 className="font-display text-lg font-semibold">Пароль</h3>
              <p className="text-xs text-forest-950/45">Смена пароля вашего аккаунта</p>
            </div>
          </div>
          <form onSubmit={changePassword} className="mt-5 space-y-4">
            <TextInput label="Текущий пароль" type="password" value={curPass} onChange={setCurPass} autoComplete="current-password" />
            <TextInput label="Новый пароль" type="password" value={newPass} onChange={setNewPass} autoComplete="new-password" placeholder="Минимум 8 символов, буквы и цифры" />
            <TextInput label="Повторите новый пароль" type="password" value={newPass2} onChange={setNewPass2} autoComplete="new-password" />
            <Btn variant="dark" type="submit" disabled={busy}>{busy ? "Сохраняем…" : "Обновить пароль"}</Btn>
          </form>
          <div className="mt-5 rounded-xl bg-cream-50 p-3.5 text-xs leading-relaxed text-forest-950/55">
            Вы вошли как <span className="font-semibold text-forest-950">{session.name}</span> ({session.login}). Роль: администратор сайта.
          </div>
        </Card>

        <Card>
          <h3 className="font-display text-lg font-semibold">Данные и резервные копии</h3>
          <p className="mt-1 text-xs text-forest-950/50">
            Занято в хранилище браузера: <b>{formatBytes(storageSize())}</b>. Резервная копия содержит контент, заявки и статистику.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Btn size="sm" variant="primary" onClick={exportData}>Скачать резервную копию</Btn>
            <Btn size="sm" variant="ghost" onClick={() => reset("gallery")}>Очистить галерею</Btn>
            <Btn size="sm" variant="danger" onClick={() => reset("content")}>Сбросить контент</Btn>
          </div>

          <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs leading-relaxed text-amber-900">
            <b>Важно.</b> Сайт сейчас работает в статическом режиме: данные сохраняются в этом браузере. Для общей работы нескольких сотрудников и приёма заявок с сайта нужна серверная версия (база данных + авторизация на сервере).
          </div>
        </Card>
      </div>
    </div>
  );
}
