import { VALUES } from "../data";
import { spotlightMove } from "../hooks";
import { useStore } from "../store";
import { Counter, Reveal, SectionTitle } from "./ui";
import { Chip, Globe, Leaf } from "./Icons";

const VALUE_ICONS = [Globe, Leaf, Chip];

export function About() {
  const { content } = useStore();
  const facts = content.aboutFacts;

  return (
    <section id="about" className="relative overflow-hidden py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <SectionTitle
            eyebrow="О медиацентре"
            title={
              <>
                Мы показываем <span className="text-forest-600">колледж</span> настоящим
              </>
            }
          />
          <Reveal delay={200}>
            <p className="text-base leading-relaxed text-forest-950/60 sm:text-lg">
              Медиацентр колледжа Университета Вернадского — команда, которая рассказывает о жизни колледжа,
              его событиях и студентах. Новости мы публикуем в официальном сообществе ВКонтакте.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 sm:mt-20 sm:gap-5 md:grid-cols-6 lg:grid-cols-12">
          <Reveal className="md:col-span-6 lg:col-span-6 lg:row-span-2">
            <figure className="group relative h-full min-h-[380px] overflow-hidden rounded-[28px] bg-forest-900 sm:min-h-[460px]">
              <img
                src="/images/media-studio.jpg"
                alt="Съёмочная команда медиацентра колледжа"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.6s] ease-out-expo group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/25 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
                <svg width="36" height="28" viewBox="0 0 36 28" className="text-lime-500" aria-hidden>
                  <path fill="currentColor" d="M0 28V16C0 7 5 1.5 14 0l1.5 4C10 5.5 7.5 9 7.5 13H14v15H0Zm21 0V16c0-9 5-14.5 14-16l1 4c-5.5 1.5-8 5-8 9h7v15H21Z" />
                </svg>
                <blockquote className="mt-4 max-w-xl font-display text-xl leading-snug font-medium text-white sm:text-[1.6rem]">
                  Мы хотим, чтобы каждый студент видел жизнь колледжа и чувствовал себя её частью.
                </blockquote>
                <p className="mt-4 text-sm text-white/60">Команда медиацентра колледжа</p>
              </figcaption>
            </figure>
          </Reveal>

          {facts.map((f, i) => (
            <Reveal key={`${f.label}-${i}`} delay={i * 90} className="md:col-span-3 lg:col-span-3">
              <div
                onMouseMove={spotlightMove}
                className={`spotlight group h-full rounded-[28px] border p-6 transition-all duration-500 ease-out-expo hover:-translate-y-1 sm:p-7 ${
                  i === 0 ? "border-transparent bg-forest-600 text-white" : "border-forest-950/6 bg-white hover:shadow-[0_24px_60px_-24px_rgba(4,23,12,0.25)]"
                }`}
              >
                <div className={`font-display text-4xl font-semibold tracking-tight sm:text-5xl ${i === 0 ? "text-lime-400" : "text-forest-950"}`}>
                  <Counter value={f.value} suffix={f.suffix} />
                </div>
                <div className={`mt-2 text-sm font-bold tracking-wide uppercase ${i === 0 ? "text-white" : "text-forest-700"}`}>{f.label}</div>
                <p className={`mt-3 text-sm leading-relaxed ${i === 0 ? "text-white/70" : "text-forest-950/55"}`}>{f.note}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-5 grid gap-4 sm:gap-5 md:grid-cols-3">
          {VALUES.map((v, i) => {
            const Icon = VALUE_ICONS[i];
            return (
              <Reveal key={v.title} delay={i * 100}>
                <article onMouseMove={spotlightMove} className="spotlight group h-full rounded-[28px] border border-forest-950/6 bg-cream-100 p-7 transition-colors duration-500 hover:bg-white sm:p-8">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-forest-950 text-lime-400 transition-transform duration-500 ease-out-expo group-hover:-rotate-6 group-hover:scale-110">
                    <Icon width={22} height={22} />
                  </span>
                  <h3 className="mt-6 font-display text-xl font-semibold text-forest-950">{v.title}</h3>
                  <p className="mt-3 leading-relaxed text-forest-950/60">{v.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
