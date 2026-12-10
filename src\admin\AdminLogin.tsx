import { useEffect, useState, type FormEvent } from "react";
import { createTechAdmin, getLockRemaining, hasTechAdmin, verifyLogin, type Session } from "../auth";
import { Logo, LogoMark } from "../components/Logo";
import { ArrowRight, Check, Close, VK } from "../components/Icons";
import { IcoEye, IcoLock } from "./AdminUI";

export function AdminLogin({ onSuccess, onExit }: { onSuccess: (session: Session) => void; onExit: () => void }) {
  const [setupMode, setSetupMode] = useState(() => !hasTechAdmin());
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [name, setName] = useState("Технический администратор");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setSetupMode(!hasTechAdmin());
  }, []);

  const submitLogin = async (e: FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setError("");
    const left = getLockRemaining();
    if (left > 0) {
      setError(`Слишком много попыток. Повторите через ${Math.ceil(left / 1000)} с.`);
      return;
    }
    setLoading(true);
    const res = await verifyLogin(login, password);
    setLoading(false);
    if (res.ok && res.session) onSuccess(res.session);
    else setError(res.error || "Не удалось войти");
  };

  const submitSetup = async (e: FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setError("");
    if (password !== password2) {
      setError("Пароли не совпадают.");
      return;
    }
    setLoading(true);
    const created = await createTechAdmin(login, password, name);
    if (!created.ok) {
      setLoading(false);
      setError(created.error || "Не удалось создать аккаунт.");
      return;
    }
    const res = await verifyLogin(login, password);
    setLoading(false);
    if (res.ok && res.session) onSuccess(res.session);
    else {
      setSetupMode(false);
      setError("Аккаунт создан. Теперь войдите с указанными данными.");
    }
  };

  return (
    <div className="grain relative flex min-h-screen items-center justify-center overflow-hidden bg-forest-950 px-4 py-10 text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-20 h-[520px] w-[520px] rounded-full bg-forest-600/30 blur-[110px]" />
        <div className="absolute -right-20 -bottom-40 h-[460px] w-[460px] rounded-full bg-lime-500/10 blur-[120px]" />
        <svg viewBox="0 0 100 100" className="spin-slow absolute top-1/2 left-1/2 h-[130vmin] w-[130vmin] -translate-x-1/2 -translate-y-1/2 text-white/8">
          {Array.from({ length: 22 }).map((_, i) => (
            <line key={i} x1={0} y1={i * 5} x2={100} y2={i * 5 - 20} stroke="currentColor" strokeWidth="0.15" />
          ))}
        </svg>
      </div>

      <div className="relative grid w-full max-w-5xl overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.03] shadow-[0_40px_120px_-40px_rgba(0,0,0,0.8)] backdrop-blur-xl lg:grid-cols-[1.05fr_1fr]">
        <div className="hidden flex-col justify-between p-10 lg:flex xl:p-12">
          <div>
            <Logo light />
            <div className="mt-16">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-bold tracking-[0.14em] text-lime-400 uppercase">
                <IcoLock width={13} height={13} /> Закрытый раздел
              </span>
              <h1 className="mt-5 font-display text-[2.4rem] leading-[1.05] font-semibold tracking-tight xl:text-[2.9rem]">
                Панель
                <br />
                управления
                <br />
                <span className="brand-text">медиацентра</span>
              </h1>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/55">
                {setupMode
                  ? "Первый запуск: создайте аккаунт технического администратора. Он сможет добавлять администраторов и управлять техническими настройками."
                  : "Войдите под своей ролью. Технический администратор управляет доступами и техническими настройками, администраторы — контентом сайта."}
              </p>
            </div>
          </div>
          <ul className="mt-14 space-y-3 text-sm text-white/60">
            {(setupMode
              ? [
                  "Технический администратор создаётся один раз",
                  "После входа можно добавить аккаунты администраторов",
                  "Сохраните логин и пароль в надёжном месте",
                ]
              : [
                  "Доступ только для сотрудников медиацентра",
                  "Сессия автоматически завершится через 8 часов",
                  "Не передавайте пароль третьим лицам",
                ]
            ).map((t) => (
              <li key={t} className="flex items-center gap-2.5">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-lime-500/15 text-lime-400">
                  <Check width={12} height={12} />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative bg-cream-50 p-6 text-forest-950 sm:p-10 lg:p-12">
          <div className="mb-8 flex items-center justify-between lg:hidden">
            <Logo />
            <a href="#/" onClick={(e) => { e.preventDefault(); onExit(); }} aria-label="На сайт" className="flex h-9 w-9 items-center justify-center rounded-full bg-forest-950/5">
              <Close width={16} height={16} />
            </a>
          </div>

          <div className="mx-auto max-w-sm">
            <div className="flex items-center gap-3 lg:hidden">
              <LogoMark className="h-9 w-9" />
              <div className="text-[11px] font-bold tracking-[0.14em] text-forest-700 uppercase">Закрытый раздел</div>
            </div>

            <h2 className="mt-6 font-display text-2xl font-semibold sm:text-3xl lg:mt-0">
              {setupMode ? "Первый запуск" : "Вход в панель"}
            </h2>
            <p className="mt-2 text-sm text-forest-950/55">
              {setupMode
                ? "Создайте аккаунт технического администратора. Этот аккаунт будет управлять доступами и техническими настройками."
                : "Введите логин и пароль вашего аккаунта."}
            </p>

            <form onSubmit={setupMode ? submitSetup : submitLogin} className="mt-8 space-y-4">
              {setupMode && (
                <label className="block">
                  <span className="mb-1.5 block text-xs font-bold tracking-wide text-forest-950/55 uppercase">Имя роли</span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Технический администратор"
                    className="w-full rounded-xl border border-forest-950/12 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-forest-600"
                  />
                </label>
              )}

              <label className="block">
                <span className="mb-1.5 block text-xs font-bold tracking-wide text-forest-950/55 uppercase">Логин</span>
                <input
                  type="text"
                  value={login}
                  onChange={(e) => setLogin(e.target.value)}
                  required
                  autoComplete="username"
                  placeholder="Введите логин"
                  className="w-full rounded-xl border border-forest-950/12 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-forest-600"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-bold tracking-wide text-forest-950/55 uppercase">Пароль</span>
                <span className="relative block">
                  <input
                    type={show ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    autoComplete={setupMode ? "new-password" : "current-password"}
                    placeholder={setupMode ? "Минимум 8 символов, буквы и цифры" : "Введите пароль"}
                    className="w-full rounded-xl border border-forest-950/12 bg-white py-3 pr-12 pl-4 text-sm outline-none transition-colors focus:border-forest-600"
                  />
                  <button
                    type="button"
                    onClick={() => setShow((v) => !v)}
                    aria-label={show ? "Скрыть пароль" : "Показать пароль"}
                    className="absolute top-1/2 right-3 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-forest-950/40 transition-colors hover:bg-forest-950/5 hover:text-forest-950"
                  >
                    <IcoEye width={18} height={18} />
                  </button>
                </span>
              </label>

              {setupMode && (
                <label className="block">
                  <span className="mb-1.5 block text-xs font-bold tracking-wide text-forest-950/55 uppercase">Подтверждение пароля</span>
                  <input
                    type={show ? "text" : "password"}
                    value={password2}
                    onChange={(e) => setPassword2(e.target.value)}
                    required
                    autoComplete="new-password"
                    placeholder="Повторите пароль"
                    className="w-full rounded-xl border border-forest-950/12 bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-forest-600"
                  />
                </label>
              )}

              {error && (
                <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="group flex w-full items-center justify-center gap-2 rounded-full bg-forest-950 py-3.5 font-bold text-white transition-colors hover:bg-forest-800 disabled:opacity-70"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-lime-400 border-t-transparent" /> {setupMode ? "Создаём аккаунт…" : "Проверяем…"}
                  </span>
                ) : (
                  <>
                    {setupMode ? "Создать аккаунт и войти" : "Войти в панель"}
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-lime-500 text-forest-950 transition-transform duration-300 group-hover:translate-x-0.5">
                      <ArrowRight width={15} height={15} />
                    </span>
                  </>
                )}
              </button>
            </form>

            <div className="mt-7 flex flex-col gap-3 border-t border-forest-950/8 pt-6 text-xs text-forest-950/45">
              <a href="#/" onClick={(e) => { e.preventDefault(); onExit(); }} className="inline-flex items-center gap-1.5 font-semibold text-forest-700 hover:text-forest-950">
                ← Вернуться на сайт медиацентра
              </a>
              <span className="inline-flex items-center gap-1.5">
                <VK width={14} height={14} /> Медиацентр колледжа Университета Вернадского
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
