import { useEffect, useState } from "react";
import { NAV } from "../data";
import { useStore } from "../store";
import { Logo } from "./Logo";
import { ArrowUpRight, Telegram, VK, Youtube } from "./Icons";

const COLUMNS = [
  {
    title: "Сотрудничество",
    links: [
      { label: "Заказать съёмку", href: "#contacts" },
      { label: "Пресс-аккредитация", href: "#contacts" },
      { label: "Интервью с экспертом", href: "#contacts" },
      { label: "Медиапартнёрство", href: "#contacts" },
    ],
  },
  {
    title: "Медиацентр",
    links: [
      { label: "Наша команда", href: "#team" },
      { label: "Новости и события", href: "#news" },
      { label: "Фотогалерея", href: "#gallery" },
      { label: "Присоединиться", href: "#join" },
    ],
  },
];

export function Footer() {
  const { content } = useStore();
  const { contacts, vk } = content;

  return (
    <footer className="grain relative overflow-hidden bg-forest-950 pt-16 pb-8 text-white sm:pt-24">
      <div className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <Logo light />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/55">
              Медиацентр колледжа Университета Вернадского. Рассказываем о жизни колледжа, событиях и студентах.
            </p>
            <div className="mt-6 space-y-1.5 text-sm">
              <a href={`tel:${contacts.phone.replace(/[^\d+]/g, "")}`} className="block font-semibold hover:text-lime-400">
                {contacts.phone || "Телефон уточняется"}
              </a>
              {contacts.email ? (
                <a href={`mailto:${contacts.email}`} className="block text-white/60 hover:text-lime-400">
                  {contacts.email}
                </a>
              ) : (
                <span className="block text-white/40">E-mail будет добавлен позже</span>
              )}
            </div>
            <div className="mt-6 flex gap-2">
              {[
                { I: VK, l: "ВКонтакте", href: vk.url },
                { I: Telegram, l: "Telegram", href: contacts.telegram || "#contacts" },
                { I: Youtube, l: "YouTube", href: "#contacts" },
              ].map(({ I, l, href }) => (
                <a
                  key={l}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={l}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 text-white/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-lime-500 hover:bg-lime-500 hover:text-forest-950"
                >
                  <I width={18} height={18} />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <h3 className="text-xs font-bold tracking-[0.14em] text-lime-400 uppercase">Разделы</h3>
              <ul className="mt-5 space-y-3">
                {NAV.map((n) => (
                  <li key={n.id}>
                    <a href={`#${n.id}`} className="text-sm text-white/60 transition-colors hover:text-white">
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            {COLUMNS.map((c) => (
              <div key={c.title}>
                <h3 className="text-xs font-bold tracking-[0.14em] text-lime-400 uppercase">{c.title}</h3>
                <ul className="mt-5 space-y-3">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} className="text-sm text-white/60 transition-colors hover:text-white">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div aria-hidden className="mt-16 overflow-hidden sm:mt-24">
          <div className="brand-text font-display text-[13vw] leading-[0.85] font-bold tracking-[-0.04em] whitespace-nowrap opacity-90 lg:text-[10.5rem]">МЕДИАЦЕНТР</div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2025–{new Date().getFullYear()} Медиацентр колледжа Университета Вернадского</span>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <a href={vk.url} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              Сообщество ВКонтакте
            </a>
              <a href="#contacts" className="hover:text-white">
                Связаться с редакцией
              </a>
            <a href="#/MediaAdministrator" className="inline-flex items-center gap-1 hover:text-white">
              Вход для команды <ArrowUpRight width={12} height={12} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 1.2);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <a
      href="#top"
      aria-label="Наверх"
      className={`fixed right-4 bottom-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-forest-950 text-lime-400 shadow-[0_12px_30px_-8px_rgba(4,23,12,0.5)] transition-all duration-500 ease-out-expo hover:bg-lime-500 hover:text-forest-950 sm:right-6 sm:bottom-6 sm:h-14 sm:w-14 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
      style={{ marginBottom: "env(safe-area-inset-bottom)" }}
    >
      <ArrowUpRight className="-rotate-45" />
    </a>
  );
}
