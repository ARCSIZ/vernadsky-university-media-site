import { useEffect, useMemo, useRef, useState } from "react";
import type { TeamMember } from "../data";
import { useStore } from "../store";
import { Reveal, SectionTitle } from "./ui";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "./Icons";

const chunk = <T,>(arr: T[], size: number) => {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
};

export function Team() {
  const { content } = useStore();
  const team = content.team;
  const pages = useMemo(() => chunk(team, 2), [team]);
  const [page, setPage] = useState(0);
  const touchX = useRef<number | null>(null);
  const current = Math.min(page, Math.max(0, pages.length - 1));

  useEffect(() => {
    if (page > pages.length - 1) setPage(0);
  }, [page, pages.length]);

  const go = (d: number) => setPage((p) => (pages.length ? (p + d + pages.length) % pages.length : 0));

  return (
    <section id="team" className="grain relative overflow-hidden bg-forest-950 py-20 text-white sm:py-28 lg:py-36">
      <div aria-hidden className="pointer-events-none absolute top-0 left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-forest-600/15 blur-[140px]" />
      <div className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <SectionTitle
              light
              eyebrow="Наша команда"
              title={
                <>
                  Люди, которые <span className="brand-text">рассказывают</span>
                </>
              }
              text="Состав команды медиацентра колледжа. Листайте карточки, чтобы познакомиться."
            />
          </div>

          <Reveal delay={150}>
            <div className="flex items-center gap-4">
              <span className="font-display text-sm text-white/45 tabular-nums">
                <span className="text-white">{String(current + 1).padStart(2, "0")}</span> / {String(Math.max(pages.length, 1)).padStart(2, "0")}
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  disabled={pages.length < 2}
                  aria-label="Предыдущая пара сотрудников"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-white transition-all duration-300 hover:border-lime-500 hover:bg-lime-500 hover:text-forest-950 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-white/15 disabled:hover:bg-transparent disabled:hover:text-white"
                >
                  <ArrowLeft />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  disabled={pages.length < 2}
                  aria-label="Следующая пара сотрудников"
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-lime-500 text-forest-950 transition-all duration-300 hover:bg-lime-400 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ArrowRight />
                </button>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={100} className="mt-10 sm:mt-14">
          <div
            className="overflow-hidden"
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1);
              touchX.current = null;
            }}
          >
            <div
              className="flex transition-transform duration-700 ease-out-expo"
              style={{ transform: `translate3d(-${current * 100}%, 0, 0)` }}
            >
              {pages.length === 0 && (
                <div className="flex w-full flex-col items-center justify-center rounded-[24px] border border-dashed border-white/15 px-6 py-16 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-lime-500 text-forest-950">
                    <ArrowUpRight width={22} height={22} />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-semibold sm:text-2xl">Команда скоро появится</h3>
                  <p className="mt-2 max-w-sm text-sm text-white/50">
                    Карточки сотрудников появятся здесь. Хотите стать частью редакции — напишите нам.
                  </p>
                  <a href="#contacts" className="mt-5 rounded-full bg-white/10 px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-white/20">
                    Связаться с медиацентром
                  </a>
                </div>
              )}
              {pages.map((pair, pi) => (
                <div key={pi} className="grid w-full shrink-0 grid-cols-2 gap-2.5 pr-0 sm:gap-5">
                  {pair.map((member) => (
                    <TeamCard key={member.id} member={member} />
                  ))}
                  {pair.length === 1 && (
                    <a
                      href="#contacts"
                      className="group flex flex-col items-center justify-center gap-4 rounded-[24px] border border-dashed border-white/15 p-6 text-center transition-colors hover:border-lime-500/50 hover:bg-white/[0.03]"
                    >
                      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/15 text-lime-400 transition-transform duration-500 group-hover:rotate-45">
                        <ArrowUpRight width={22} height={22} />
                      </span>
                      <span className="font-display text-lg font-medium sm:text-2xl">Хотите в команду?</span>
                      <span className="text-sm text-white/50">Напишите нам — обсудим стажировку и проекты</span>
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-7 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Страницы команды">
            {pages.map((pair, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={current === i}
                aria-label={`Показать сотрудников: ${pair.map((p) => p.name).join(", ")}`}
                onClick={() => setPage(i)}
                className={`h-1.5 rounded-full transition-all duration-500 ease-out-expo ${current === i ? "w-10 bg-lime-500" : "w-4 bg-white/15 hover:bg-white/35"}`}
              />
            ))}
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/45 sm:text-right">
            Фотографии и состав команды можно обновить в панели администратора.
          </p>
        </div>
      </div>
    </section>
  );
}

function TeamCard({ member }: { member: TeamMember }) {
  const initials = member.vacancy
    ? "+"
    : member.name
        .split(" ")
        .map((w) => w[0])
        .slice(0, 2)
        .join("");

  return (
    <article className="group relative overflow-hidden rounded-[22px] border border-white/8 bg-white/[0.04] transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:border-lime-500/30 hover:bg-white/[0.06] sm:rounded-[28px]">
      <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[4/4.6]">
        {member.photo ? (
          <img
            src={member.photo}
            alt={`${member.name} — ${member.role}`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105"
          />
        ) : (
          <div className="grain absolute inset-0 flex flex-col items-center justify-center overflow-hidden bg-[radial-gradient(120%_100%_at_20%_0%,#0e5a2c_0%,#072414_55%,#04170c_100%)]">
            <svg viewBox="0 0 100 100" className="absolute -top-8 -right-8 h-36 w-36 text-white/8" aria-hidden>
              <circle cx="50" cy="50" r="49" fill="none" stroke="currentColor" strokeWidth="0.7" strokeDasharray="2 3" />
            </svg>
            <svg viewBox="0 0 100 100" className="absolute -bottom-10 -left-10 h-40 w-40 opacity-20" aria-hidden>
              <circle cx="30" cy="30" r="8" fill="#117a3a" />
              <circle cx="50" cy="14" r="4" fill="#8cc63f" />
              <circle cx="22" cy="52" r="5" fill="#8cc63f" />
              <circle cx="48" cy="48" r="3" fill="#d4e24a" />
            </svg>
            <div className="relative flex flex-col items-center px-3 text-center">
              <span
                className={`font-display font-semibold text-lime-400/90 ${
                  member.vacancy ? "text-6xl sm:text-7xl" : "text-4xl sm:text-6xl"
                }`}
              >
                {initials}
              </span>
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" className="mt-4 text-white/35">
                <path d="M3 8.5A2.5 2.5 0 0 1 5.5 6h1.2a2 2 0 0 0 1.6-.8l.9-1.2a2 2 0 0 1 1.6-.8h2.4a2 2 0 0 1 1.6.8l.9 1.2a2 2 0 0 0 1.6.8h1.2A2.5 2.5 0 0 1 21 8.5v8A2.5 2.5 0 0 1 18.5 19h-13A2.5 2.5 0 0 1 3 16.5v-8Z" />
                <circle cx="12" cy="12.5" r="3.2" />
              </svg>
              <span className="mt-3 max-w-[150px] text-[10px] leading-snug tracking-wide text-white/35 uppercase sm:text-[11px]">
                {member.vacancy ? "Свободная позиция" : "Фотография скоро появится"}
              </span>
            </div>
          </div>
        )}

        <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-3 sm:p-4">
          <span
            className={`rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wide uppercase backdrop-blur sm:px-3 sm:text-[11px] ${
              member.badge === "Руководитель"
                ? "bg-lime-500 text-forest-950"
                : member.badge === "Заместитель"
                  ? "bg-white text-forest-950"
                  : "border border-white/20 bg-forest-950/45 text-white/80"
            }`}
          >
            {member.badge || (member.vacancy ? "В команду" : "Команда")}
          </span>
          {!member.vacancy && (
            <a
              href="#contacts"
              aria-label={`Написать в медиацентр — ${member.name}`}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-forest-950/40 text-white/80 backdrop-blur transition-all duration-300 hover:bg-lime-500 hover:text-forest-950 sm:h-9 sm:w-9"
            >
              <ArrowUpRight width={15} height={15} />
            </a>
          )}
        </div>
      </div>

      <div className="p-3.5 sm:p-5">
        <h3 className="font-display text-[13.5px] leading-tight font-semibold sm:text-xl">{member.name}</h3>
        <p className="mt-1.5 text-[11px] leading-snug text-lime-400 sm:text-sm">{member.role}</p>
        <p className="mt-3 hidden text-[13px] leading-relaxed text-white/45 sm:block">{member.bio}</p>
        {member.vacancy && (
          <a href="#contacts" className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-bold text-white transition-colors hover:text-lime-400 sm:text-[13px]">
            Откликнуться <ArrowUpRight width={14} height={14} />
          </a>
        )}
      </div>
    </article>
  );
}
