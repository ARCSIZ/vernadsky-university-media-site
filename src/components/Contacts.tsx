import { useState, type FormEvent } from "react";
import { TOPICS } from "../data";
import { useStore } from "../store";
import { Reveal, SectionTitle } from "./ui";
import { ArrowUpRight, Check, Clock, Mail, Phone, Pin, VK } from "./Icons";

type Errors = Partial<Record<"name" | "contact" | "agree", string>>;

export function Contacts() {
  const { content, addRequest } = useStore();
  const { contacts, vk } = content;
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [topic, setTopic] = useState(TOPICS[0]);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const name = String(fd.get("name") || "").trim();
    const contact = String(fd.get("contact") || "").trim();
    const message = String(fd.get("message") || "").trim();
    const next: Errors = {};
    if (name.length < 2) next.name = "Укажите имя";
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
    const isPhone = contact.replace(/\D/g, "").length >= 10;
    if (!isEmail && !isPhone) next.contact = "Введите телефон или e-mail";
    if (!fd.get("agree")) next.agree = "Необходимо согласие";
    setErrors(next);
    if (Object.keys(next).length) return;
    setLoading(true);
    setTimeout(() => {
      addRequest({ name, contact, topic, message });
      setLoading(false);
      setSent(true);
      form.reset();
    }, 700);
  };

  const items = [
    { icon: Pin, label: "Адрес", value: contacts.address, href: `https://yandex.ru/maps/?text=${encodeURIComponent(contacts.address)}` },
    { icon: Phone, label: "Медиацентр", value: contacts.phone || "Телефон уточняется", href: contacts.phone ? `tel:${contacts.phone.replace(/[^\d+]/g, "")}` : undefined },
    { icon: Mail, label: "Электронная почта", value: contacts.email || "Будет добавлена позже", href: contacts.email ? `mailto:${contacts.email}` : undefined },
    { icon: Clock, label: "Часы работы", value: contacts.hours },
  ];

  return (
    <section id="contacts" className="relative pt-4 pb-20 sm:pb-28 lg:pb-36">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Контакты"
          title={<>Связь с медиацентром</>}
          text="Напишите нам по вопросам съёмки, публикаций, сотрудничества или вступления в команду."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="flex flex-col gap-3">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {items.map(({ icon: Icon, label, value, href }, i) => {
                const inner = (
                  <>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-cream-200/70 text-forest-700 transition-all duration-500 group-hover:bg-forest-950 group-hover:text-lime-400">
                      <Icon />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold tracking-wide text-forest-950/45 uppercase">{label}</span>
                      <span className="mt-1 block font-semibold break-words text-forest-950">{value}</span>
                    </span>
                  </>
                );
                const cls =
                  "group flex items-center gap-4 rounded-3xl border border-forest-950/6 bg-white p-5 transition-all duration-500 ease-out-expo hover:-translate-y-0.5 hover:shadow-[0_20px_50px_-24px_rgba(4,23,12,0.3)]";
                return (
                  <Reveal key={label} delay={i * 60}>
                    {href ? (
                      <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className={cls}>
                        {inner}
                      </a>
                    ) : (
                      <div className={cls}>{inner}</div>
                    )}
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={260}>
              <a
                href={vk.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-3xl border border-forest-950/6 bg-white p-5 transition-all duration-500 ease-out-expo hover:-translate-y-0.5 hover:shadow-[0_20px_50px_-24px_rgba(4,23,12,0.3)]"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0077FF] text-white">
                  <VK width={22} height={22} />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold tracking-wide text-forest-950/45 uppercase">Сообщество</span>
                  <span className="mt-1 block font-semibold text-forest-950">ВКонтакте · {vk.handle}</span>
                </span>
                <ArrowUpRight className="ml-auto shrink-0 text-forest-950/30 transition-all group-hover:rotate-45 group-hover:text-forest-950" />
              </a>
            </Reveal>

            <Reveal delay={320}>
              <div className="relative h-48 overflow-hidden rounded-3xl border border-forest-950/6 bg-cream-200 sm:h-56">
                <iframe
                  title="Медиацентр на карте"
                  src={`https://yandex.ru/map-widget/v1/?text=${encodeURIComponent(contacts.address)}&z=15`}
                  className="absolute inset-0 h-full w-full grayscale-[0.35]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <div className="relative h-full overflow-hidden rounded-[32px] bg-forest-950 p-6 text-white sm:p-10">
              <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-forest-600/40 blur-3xl" />
              {sent ? (
                <div className="fade-up relative flex h-full min-h-[440px] flex-col items-center justify-center text-center">
                  <span className="flex h-20 w-20 items-center justify-center rounded-full bg-lime-500 text-forest-950">
                    <Check width={36} height={36} />
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-semibold">Заявка отправлена</h3>
                  <p className="mt-3 max-w-sm text-white/60">
                    Сообщение попало в редакцию медиацентра. Мы свяжемся с вами в рабочее время.
                  </p>
                  <button onClick={() => setSent(false)} className="mt-8 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold transition-colors hover:bg-white/10">
                    Отправить ещё
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="relative">
                  <h3 className="font-display text-2xl font-semibold sm:text-3xl">Связь с медиацентром</h3>
                  <p className="mt-2 text-white/55">Расскажите о задаче — мы предложим формат и сроки.</p>

                  <fieldset className="mt-7">
                    <legend className="mb-3 text-sm text-white/55">Тема обращения</legend>
                    <div className="flex flex-wrap gap-2">
                      {TOPICS.map((t) => (
                        <label
                          key={t}
                          className={`cursor-pointer rounded-full border px-3.5 py-2 text-[13px] font-semibold transition-all duration-300 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-lime-500 ${
                            topic === t ? "border-lime-500 bg-lime-500 text-forest-950" : "border-white/15 text-white/70 hover:border-white/40"
                          }`}
                        >
                          <input type="radio" name="topic" value={t} checked={topic === t} onChange={() => setTopic(t)} className="sr-only" />
                          {t}
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <Field name="name" label="Ваше имя" error={errors.name} autoComplete="name" />
                    <Field name="contact" label="Телефон или e-mail" error={errors.contact} autoComplete="email" />
                  </div>
                  <div className="mt-4">
                    <label className="block">
                      <span className="sr-only">Сообщение</span>
                      <textarea
                        name="message"
                        rows={4}
                        placeholder="Расскажите, что хотите снять, с кем встретиться или о чём узнать"
                        className="w-full resize-none rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm text-white placeholder:text-white/40 transition-colors outline-none focus:border-lime-500/60"
                      />
                    </label>
                  </div>

                  <label className="mt-5 flex cursor-pointer items-start gap-3 text-sm text-white/60">
                    <input type="checkbox" name="agree" className="peer sr-only" />
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-white/25 text-transparent transition-all peer-checked:border-lime-500 peer-checked:bg-lime-500 peer-checked:text-forest-950 peer-focus-visible:ring-2 peer-focus-visible:ring-lime-500">
                      <Check width={14} height={14} />
                    </span>
                    <span>
                      Согласен на обработку персональных данных
                      {errors.agree && <span className="block text-xs text-red-300">{errors.agree}</span>}
                    </span>
                  </label>

                  <button
                    type="submit"
                    disabled={loading}
                    className="group mt-7 inline-flex w-full items-center justify-center gap-3 rounded-full bg-lime-500 py-3 pr-3 pl-7 font-bold text-forest-950 transition-all hover:bg-lime-400 disabled:opacity-70 sm:w-auto"
                  >
                    {loading ? "Отправляем…" : "Отправить в медиацентр"}
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-forest-950 text-lime-400 transition-transform duration-500 group-hover:rotate-45">
                      {loading ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-lime-400 border-t-transparent" /> : <ArrowUpRight width={18} height={18} />}
                    </span>
                  </button>
                  <p className="mt-3 text-xs text-white/35">Заявка сохраняется в панели администратора медиацентра.</p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({ name, label, error, autoComplete }: { name: string; label: string; error?: string; autoComplete?: string }) {
  return (
    <label className="block">
      <span className="relative block">
        <input
          name={name}
          placeholder=" "
          autoComplete={autoComplete}
          aria-invalid={!!error}
          className={`peer w-full rounded-2xl border bg-white/5 px-5 pt-6 pb-2.5 text-sm text-white transition-colors outline-none focus:border-lime-500/60 ${error ? "border-red-400/60" : "border-white/10"}`}
        />
        <span className="pointer-events-none absolute top-1/2 left-5 -translate-y-1/2 text-sm text-white/45 transition-all duration-300 peer-focus:top-4 peer-focus:text-[11px] peer-focus:text-lime-400 peer-[:not(:placeholder-shown)]:top-4 peer-[:not(:placeholder-shown)]:text-[11px]">
          {label}
        </span>
      </span>
      {error && <span className="mt-1.5 block pl-2 text-xs text-red-300">{error}</span>}
    </label>
  );
}
