import { JOIN_STEPS } from "../data";
import { Reveal, Eyebrow } from "./ui";
import { ArrowUpRight } from "./Icons";
import { LogoMark } from "./Logo";

const ROLES = ["Фотограф", "Видеограф", "Монтажёр", "Дизайнер", "Корреспондент", "SMM-редактор"];

export function Join() {
  return (
    <section id="join" className="relative py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grain relative overflow-hidden rounded-[32px] bg-forest-700 px-6 py-12 text-white sm:rounded-[40px] sm:px-12 sm:py-16 lg:px-16 lg:py-20">
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <div className="absolute -top-32 -right-20 h-[420px] w-[420px] rounded-full bg-lime-500/25 blur-[100px]" />
              <div className="absolute -bottom-40 -left-20 h-[420px] w-[420px] rounded-full bg-forest-950/60 blur-[100px]" />
              <LogoMark className="spin-slow absolute -right-24 -bottom-24 h-[420px] w-[420px] opacity-[0.08] sm:h-[560px] sm:w-[560px]" />
            </div>

            <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
              <div>
                <Eyebrow light>Присоединиться</Eyebrow>
                <h2 className="mt-5 max-w-2xl font-display text-[2rem] leading-[1.08] font-semibold tracking-tight sm:text-5xl lg:text-[3.4rem]">
                  Стань частью команды медиацентра
                </h2>
                <p className="mt-5 max-w-xl text-white/70 sm:text-lg">
                  Мы ждём студентов, которым интересны фото, видео, тексты и дизайн. Опыт — не обязателен:
                  научим снимать, монтировать и находить истории.
                </p>
                <div className="mt-7 flex flex-wrap gap-2">
                  {ROLES.map((r) => (
                    <span key={r} className="rounded-full border border-white/15 bg-forest-950/20 px-3.5 py-1.5 text-[13px] text-white/80">
                      {r}
                    </span>
                  ))}
                </div>
              </div>
              <div className="rounded-3xl border border-white/15 bg-forest-950/25 p-6 backdrop-blur sm:p-7">
                <p className="font-display text-lg leading-snug font-medium">
                  Не нужно быть профессионалом — важно хотеть рассказывать истории.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-white/60">
                  Приглашаем студентов колледжа. Работа в медиацентре — это портфолио,
                  практика и рекомендации для будущей карьеры.
                </p>
                <a
                  href="#contacts"
                  className="group mt-6 inline-flex w-full items-center justify-center gap-3 rounded-full bg-lime-500 py-3 pr-3 pl-6 font-bold text-forest-950 transition-all hover:bg-lime-400"
                >
                  Оставить заявку
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-forest-950 text-lime-400 transition-transform duration-500 group-hover:rotate-45">
                    <ArrowUpRight width={16} height={16} />
                  </span>
                </a>
              </div>
            </div>

            <ol className="relative mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
              {JOIN_STEPS.map((s) => (
                <li
                  key={s.n}
                  className="group rounded-3xl border border-white/10 bg-forest-950/25 p-6 transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:border-lime-500/40 hover:bg-forest-950/40"
                >
                  <span className="font-display text-sm font-semibold text-lime-400">{s.n}</span>
                  <h3 className="mt-5 font-display text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
