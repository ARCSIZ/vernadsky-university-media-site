import { MARQUEE, img } from "../data";
import { useStore } from "../store";
import { Noosphere } from "./Noosphere";
import { Counter } from "./ui";
import { ArrowRight, ArrowUpRight, VK } from "./Icons";
import { LogoMark } from "./Logo";

export function Hero() {
  const { content } = useStore();
  const stats = content.heroStats;

  return (
    <section id="top" className="grain relative overflow-hidden bg-forest-950 text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full bg-forest-600/25 blur-[120px]" />
        <div className="absolute top-1/3 -right-32 h-[420px] w-[420px] rounded-full bg-lime-500/10 blur-[120px]" />
      </div>
      <Noosphere className="absolute inset-0 h-full w-full" />

      <div className="relative mx-auto grid max-w-[1360px] items-center gap-12 px-4 pt-32 pb-16 sm:px-6 sm:pt-36 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8 lg:px-8 lg:pt-40 lg:pb-24">
        <div>
          <div className="fade-up" style={{ animationDelay: "100ms" }}>
            <a
              href={content.vk.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/5 py-1.5 pr-4 pl-1.5 text-[13px] font-medium text-white/80 backdrop-blur transition-colors hover:bg-white/10"
            >
              <span className="flex items-center gap-1.5 rounded-full bg-lime-500 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-forest-950 uppercase">
                <VK width={13} height={13} /> VK
              </span>
              Новости колледжа — в нашем сообществе
            </a>
          </div>

          <h1
            className="fade-up mt-7 font-display text-[2.4rem] leading-[1.03] font-semibold tracking-[-0.02em] sm:text-6xl lg:text-[4.3rem] xl:text-[4.9rem]"
            style={{ animationDelay: "220ms" }}
          >
            Медиацентр
            <br />
            <span className="brand-text">Колледжа</span>
          </h1>

          <p className="fade-up mt-7 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg" style={{ animationDelay: "340ms" }}>
            Официальное медиа колледжа Университета Вернадского. Рассказываем о жизни колледжа, событиях и людях
            — просто, честно и интересно.
          </p>

          <div className="fade-up mt-9 flex flex-col gap-3 sm:flex-row sm:items-center" style={{ animationDelay: "460ms" }}>
            <a
              href="#team"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-lime-500 py-3 pr-3 pl-7 font-bold text-forest-950 transition-all duration-300 hover:bg-lime-400 hover:shadow-[0_12px_40px_-8px_rgba(201,217,43,0.55)]"
            >
              Наша команда
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-forest-950 text-lime-400 transition-transform duration-500 ease-out-expo group-hover:translate-x-1">
                <ArrowRight width={18} height={18} />
              </span>
            </a>
            <a
              href="#news"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-7 py-4 font-semibold text-white transition-colors duration-300 hover:border-white/40 hover:bg-white/5"
            >
              Смотреть новости
            </a>
          </div>

          <dl className={`fade-up mt-12 grid max-w-xl gap-4 border-t border-white/10 pt-8 ${stats.length <= 2 ? "grid-cols-2" : "grid-cols-3"}`} style={{ animationDelay: "580ms" }}>
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-2xl font-semibold text-white sm:text-4xl">
                  <Counter value={s.value} suffix={s.suffix} />
                </dd>
                <p className="mt-1.5 text-xs leading-snug text-white/50 sm:text-sm">{s.label}</p>
              </div>
            ))}
          </dl>
        </div>

        <div className="fade-up relative mx-auto aspect-square w-full max-w-[540px]" style={{ animationDelay: "300ms" }}>
          <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0 h-full w-full text-white/15" aria-hidden>
            <circle cx="50" cy="50" r="49" fill="none" stroke="currentColor" strokeWidth="0.25" strokeDasharray="0.6 1.6" />
          </svg>
          <div className="absolute inset-[7%] overflow-hidden rounded-full ring-1 ring-white/10">
            <img
              src="/images/media-hero.jpg"
              alt="Команда медиацентра колледжа на съёмке"
              className="h-full w-full scale-105 object-cover"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-forest-950/70 via-forest-900/10 to-transparent" />
          </div>

          <div className="float-slow absolute top-[4%] -right-1 h-[32%] w-[32%] overflow-hidden rounded-full border-[5px] border-forest-950 shadow-2xl sm:right-0">
            <img src={img(8197553, 400)} alt="Съёмка события колледжа" className="h-full w-full object-cover" loading="lazy" />
          </div>

          <a
            href={content.vk.url}
            target="_blank"
            rel="noopener noreferrer"
            className="float-slow absolute bottom-[10%] -left-1 flex max-w-[240px] items-center gap-3 rounded-2xl border border-white/10 bg-forest-950/65 p-4 backdrop-blur-xl transition-colors hover:bg-forest-950/90 sm:-left-6"
            style={{ animationDelay: "-3s" }}
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-lime-500 text-forest-950">
              <VK width={22} height={22} />
            </span>
            <span>
              <span className="block text-[11px] font-bold tracking-[0.12em] text-lime-400 uppercase">ВКонтакте</span>
              <span className="mt-0.5 block text-[13px] leading-snug text-white/85">Новости и события колледжа в нашем сообществе</span>
            </span>
          </a>

          <a
            href="#contacts"
            className="group absolute right-[6%] bottom-[2%] flex h-24 w-24 items-center justify-center rounded-full bg-lime-500 text-forest-950 shadow-[0_20px_50px_-10px_rgba(201,217,43,0.5)] transition-transform duration-500 ease-out-expo hover:scale-105 sm:h-28 sm:w-28"
            aria-label="Связаться с медиацентром"
          >
            <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0 h-full w-full" aria-hidden>
              <defs>
                <path id="circlePath" d="M50 50 m-37 0 a37 37 0 1 1 74 0 a37 37 0 1 1 -74 0" />
              </defs>
              <text className="fill-forest-950 text-[10.5px] font-bold tracking-[0.2em] uppercase">
                <textPath href="#circlePath">Съёмка • Новости • Колледж •</textPath>
              </text>
            </svg>
            <ArrowUpRight width={26} height={26} className="transition-transform duration-500 group-hover:rotate-45" />
          </a>
        </div>
      </div>

      <div className="relative border-y border-white/8 bg-forest-900/60 py-4 backdrop-blur">
        <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
          <div className="marquee flex shrink-0 items-center gap-10 pr-10">
            {[...MARQUEE, ...MARQUEE].map((m, i) => (
              <span key={i} className="flex shrink-0 items-center gap-10 font-display text-sm font-medium tracking-wide text-white/70 sm:text-base">
                {m}
                <LogoMark className="h-5 w-5 opacity-80" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
