import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { NAV } from "../data";
import { useActiveSection, useScrolled } from "../hooks";
import { useStore } from "../store";
import { Logo } from "./Logo";
import { ArrowUpRight, Telegram, VK, Youtube } from "./Icons";

const IDS = NAV.map((n) => n.id);

export function Header() {
  const { content, trackSection } = useStore();
  const scrolled = useScrolled(40);
  const active = useActiveSection(IDS);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const navRef = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState({ left: 0, width: 0, visible: false });

  useEffect(() => {
    if (active) trackSection(active);
  }, [active, trackSection]);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(h > 0 ? window.scrollY / h : 0);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  useLayoutEffect(() => {
    const update = () => {
      const nav = navRef.current;
      const link = nav?.querySelector<HTMLAnchorElement>(`a[data-id="${active}"]`);
      if (!nav || !link) return setPill((p) => ({ ...p, visible: false }));
      setPill({ left: link.offsetLeft, width: link.offsetWidth, visible: true });
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [active]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const dark = !scrolled && !open;
  const phone = content.contacts.phone;

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out-expo ${scrolled ? "py-2.5" : "py-4 sm:py-5"}`}>
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div
            className={`relative flex items-center justify-between gap-3 rounded-2xl px-3 py-2 transition-all duration-500 ease-out-expo sm:px-4 ${
              scrolled
                ? "border border-forest-950/5 bg-white/80 shadow-[0_8px_40px_-12px_rgba(4,23,12,0.18)] backdrop-blur-xl"
                : "border border-transparent"
            }`}
          >
            <a href="#top" aria-label="Медиацентр колледжа — на главную" className="relative z-10 shrink-0">
              <Logo light={dark} />
            </a>

            <nav aria-label="Основная навигация" className="hidden xl:block">
              <div ref={navRef} className="relative flex items-center gap-0.5">
                <span
                  aria-hidden
                  className={`absolute top-0 h-full rounded-full transition-all duration-500 ease-out-expo ${
                    dark ? "bg-white/10" : "bg-forest-600/8"
                  } ${pill.visible ? "opacity-100" : "opacity-0"}`}
                  style={{ left: pill.left, width: pill.width }}
                />
                {NAV.map((n) => (
                  <a
                    key={n.id}
                    data-id={n.id}
                    href={`#${n.id}`}
                    className={`relative rounded-full px-3.5 py-2 text-[13.5px] font-semibold whitespace-nowrap transition-colors duration-300 2xl:px-4 2xl:text-[14px] ${
                      dark
                        ? active === n.id
                          ? "text-white"
                          : "text-white/70 hover:text-white"
                        : active === n.id
                          ? "text-forest-700"
                          : "text-forest-950/65 hover:text-forest-950"
                    }`}
                  >
                    {n.label}
                  </a>
                ))}
              </div>
            </nav>

            <div className="relative z-10 flex items-center gap-2">
              <a
                href={content.vk.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Сообщество медиацентра ВКонтакте"
                className={`hidden h-11 w-11 items-center justify-center rounded-full border transition-colors lg:flex ${
                  dark ? "border-white/15 text-white hover:bg-white/10" : "border-forest-950/10 text-forest-800 hover:bg-forest-600/5"
                }`}
              >
                <VK width={18} height={18} />
              </a>
              {phone && (
                <a
                  href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                  className={`hidden text-sm font-semibold 2xl:block ${dark ? "text-white/80" : "text-forest-950/70"}`}
                >
                  {phone}
                </a>
              )}
              <a
                href="#contacts"
                className="group hidden items-center gap-2 rounded-full bg-lime-500 py-2.5 pr-2.5 pl-5 text-sm font-bold text-forest-950 transition-all duration-300 hover:bg-lime-400 hover:shadow-[0_8px_30px_-6px_rgba(201,217,43,0.6)] sm:inline-flex"
              >
                Связаться
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-forest-950 text-lime-400 transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight width={15} height={15} />
                </span>
              </a>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Закрыть меню" : "Открыть меню"}
                className={`relative flex h-11 w-11 items-center justify-center rounded-full transition-colors xl:hidden ${
                  open ? "bg-lime-500 text-forest-950" : dark ? "bg-white/10 text-white" : "bg-forest-950 text-white"
                }`}
              >
                <span className="relative block h-3 w-5">
                  <span className={`absolute left-0 h-0.5 w-5 rounded bg-current transition-all duration-500 ease-out-expo ${open ? "top-[5px] rotate-45" : "top-0"}`} />
                  <span className={`absolute left-0 h-0.5 rounded bg-current transition-all duration-500 ease-out-expo ${open ? "top-[5px] w-5 -rotate-45" : "top-[10px] w-3"}`} />
                </span>
              </button>
            </div>

            {scrolled && (
              <span
                aria-hidden
                className="brand-gradient absolute bottom-0 left-4 h-[2px] origin-left rounded-full"
                style={{ width: "calc(100% - 2rem)", transform: `scaleX(${progress})` }}
              />
            )}
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 bg-forest-950 transition-[clip-path] duration-700 ease-out-expo xl:hidden ${
          open ? "[clip-path:circle(150%_at_calc(100%-2.5rem)_2.5rem)]" : "pointer-events-none [clip-path:circle(0%_at_calc(100%-2.5rem)_2.5rem)]"
        }`}
        aria-hidden={!open}
      >
        <div className="grain pointer-events-none absolute inset-0" />
        <div className="absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-forest-600/30 blur-3xl" />
        <div className="relative flex h-full flex-col overflow-y-auto px-6 pt-28 pb-10 sm:px-10">
          <nav aria-label="Мобильная навигация">
            <ul className="space-y-1">
              {NAV.map((n, i) => (
                <li
                  key={n.id}
                  className="transition-all duration-700 ease-out-expo"
                  style={{
                    transitionDelay: open ? `${120 + i * 55}ms` : "0ms",
                    opacity: open ? 1 : 0,
                    transform: open ? "none" : "translateY(24px)",
                  }}
                >
                  <a
                    href={`#${n.id}`}
                    onClick={() => setOpen(false)}
                    tabIndex={open ? 0 : -1}
                    className={`group flex items-center justify-between border-b border-white/8 py-4 font-display text-[1.7rem] font-medium sm:text-3xl ${
                      active === n.id ? "text-lime-400" : "text-white"
                    }`}
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-sans text-xs text-white/35">0{i + 1}</span>
                      {n.label}
                    </span>
                    <ArrowUpRight className="text-white/30 transition-all group-active:rotate-45 group-active:text-lime-400" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div
            className="mt-auto space-y-5 pt-10 transition-all duration-700"
            style={{ transitionDelay: open ? "480ms" : "0ms", opacity: open ? 1 : 0 }}
          >
            <a
              href="#contacts"
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-lime-500 py-4 font-bold text-forest-950"
            >
              Связаться с медиацентром <ArrowUpRight width={18} height={18} />
            </a>
            <div className="flex items-center justify-between text-white/60">
              <a href={phone ? `tel:${phone.replace(/[^\d+]/g, "")}` : "#contacts"} tabIndex={open ? 0 : -1} className="text-sm font-semibold text-white">
                {phone || "Телефон уточняется"}
              </a>
              <div className="flex gap-2">
                {[
                  { I: VK, href: content.vk.url, l: "ВКонтакте" },
                  { I: Telegram, href: content.contacts.telegram || "#", l: "Telegram" },
                  { I: Youtube, href: "#", l: "YouTube" },
                ].map(({ I, href, l }) => (
                  <a key={l} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" tabIndex={open ? 0 : -1} aria-label={l} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10">
                    <I width={18} height={18} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
