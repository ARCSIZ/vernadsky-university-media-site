import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { GALLERY_CATEGORIES } from "../data";
import { useStore, type GalleryItem } from "../store";
import { Reveal, SectionTitle } from "./ui";
import { ArrowLeft, ArrowRight, ArrowUpRight, Close, Expand, VK } from "./Icons";

export function Gallery() {
  const { content } = useStore();
  const [cat, setCat] = useState<(typeof GALLERY_CATEGORIES)[number]>("Все");
  const [index, setIndex] = useState<number | null>(null);

  const photos = useMemo(
    () => (cat === "Все" ? content.gallery : content.gallery.filter((p) => p.category === cat)),
    [cat, content.gallery],
  );

  const counts = useMemo(() => {
    const map: Record<string, number> = { Все: content.gallery.length };
    content.gallery.forEach((p) => (map[p.category] = (map[p.category] || 0) + 1));
    return map;
  }, [content.gallery]);

  return (
    <section id="gallery" className="relative bg-cream-100 py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionTitle
            eyebrow="Галерея"
            title={
              <>
                Кадры <span className="text-forest-600">медиацентра</span>
              </>
            }
            text="Фотографии мероприятий, съёмок и жизни колледжа."
          />
          <Reveal delay={150}>
            <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
              {GALLERY_CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setCat(c)}
                  aria-pressed={cat === c}
                  className={`shrink-0 rounded-full border px-4 py-2.5 text-sm font-semibold transition-all duration-300 ${
                    cat === c
                      ? "border-forest-950 bg-forest-950 text-white"
                      : "border-forest-950/12 text-forest-950/70 hover:border-forest-950/40 hover:text-forest-950"
                  }`}
                >
                  {c}
                  {counts[c] ? (
                    <span className={`ml-1.5 text-xs ${cat === c ? "text-lime-400" : "text-forest-950/40"}`}>{counts[c]}</span>
                  ) : null}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        {content.gallery.length === 0 ? (
          <Reveal delay={100} className="mt-12">
            <div className="relative overflow-hidden rounded-[32px] border border-dashed border-forest-950/15 bg-white/60 px-6 py-14 text-center sm:px-12 sm:py-20">
              <div aria-hidden className="pointer-events-none absolute inset-0">
                <div className="absolute -top-20 -left-20 h-64 w-64 rounded-full bg-lime-500/15 blur-3xl" />
                <div className="absolute -right-20 -bottom-20 h-64 w-64 rounded-full bg-forest-600/10 blur-3xl" />
              </div>
              <div className="relative mx-auto max-w-lg">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-forest-950 text-lime-400 shadow-[0_20px_50px_-20px_rgba(4,23,12,0.6)]">
                  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M3 8.5A2.5 2.5 0 0 1 5.5 6h1.2a2 2 0 0 0 1.6-.8l.9-1.2a2 2 0 0 1 1.6-.8h2.4a2 2 0 0 1 1.6.8l.9 1.2a2 2 0 0 0 1.6.8h1.2A2.5 2.5 0 0 1 21 8.5v8A2.5 2.5 0 0 1 18.5 19h-13A2.5 2.5 0 0 1 3 16.5v-8Z" />
                    <circle cx="12" cy="12.5" r="3.2" />
                  </svg>
                </div>
                <h3 className="mt-6 font-display text-2xl font-semibold text-forest-950 sm:text-3xl">Галерея пока пополняется</h3>
                <p className="mt-3 leading-relaxed text-forest-950/55">
                  Здесь пока нет фотографий. Администратор может добавить их через панель управления.
                </p>
                <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                  <a
                    href={content.vk.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#0077FF] px-6 py-3.5 font-semibold text-white transition-all hover:bg-[#0069e0]"
                  >
                    <VK width={18} height={18} /> Смотреть ВКонтакте
                  </a>
                  <a
                    href="#contacts"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-forest-950/15 px-6 py-3.5 font-semibold text-forest-950 transition-colors hover:bg-forest-950/5"
                  >
                    Предложить материал <ArrowUpRight width={16} height={16} />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        ) : photos.length === 0 ? (
          <div className="mt-12 rounded-[28px] border border-dashed border-forest-950/15 px-6 py-16 text-center text-forest-950/55">
            В категории «{cat}» пока нет фотографий.
          </div>
        ) : (
          <div key={cat} className="mt-12 columns-2 gap-3 sm:gap-5 lg:columns-3 xl:columns-4">
            {photos.map((p, i) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setIndex(i)}
                className="fade-up group relative mb-3 block w-full overflow-hidden rounded-[20px] bg-cream-200 break-inside-avoid focus-visible:ring-2 focus-visible:ring-forest-600 focus-visible:outline-none sm:mb-5 sm:rounded-[24px]"
                style={{ animationDelay: `${Math.min(i, 10) * 50}ms` }}
                aria-label={`Открыть фото: ${p.caption || p.category}`}
              >
                <img
                  src={p.src}
                  alt={p.caption || "Фотография медиацентра"}
                  loading="lazy"
                  decoding="async"
                  className={`w-full object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-110 ${p.tall ? "aspect-[3/4]" : "aspect-[4/3]"}`}
                />
                <span className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute right-3 bottom-3 left-3 flex translate-y-3 items-end justify-between gap-2 text-left opacity-0 transition-all duration-500 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100">
                  <span>
                    <span className="block text-[11px] font-bold tracking-widest text-lime-400 uppercase">{p.category}</span>
                    <span className="mt-0.5 block text-sm font-semibold text-white">{p.caption}</span>
                  </span>
                  <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur sm:flex">
                    <Expand width={16} height={16} />
                  </span>
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      <Lightbox photos={photos} index={index} setIndex={setIndex} />
    </section>
  );
}

function Lightbox({ photos, index, setIndex }: { photos: GalleryItem[]; index: number | null; setIndex: (i: number | null) => void }) {
  const open = index !== null;
  const touchX = useRef<number | null>(null);

  const go = useCallback(
    (d: number) => {
      if (index === null) return;
      setIndex((index + d + photos.length) % photos.length);
    },
    [index, photos.length, setIndex],
  );

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, go, setIndex]);

  if (!open || index === null || !photos[index]) return null;
  const p = photos[index];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={p.caption}
      className="fixed inset-0 z-[70] flex flex-col bg-forest-950/95 backdrop-blur-md"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <div className="flex items-center justify-between p-4 text-white sm:p-6">
        <span className="font-display text-sm text-white/60">
          <span className="text-white">{String(index + 1).padStart(2, "0")}</span> / {String(photos.length).padStart(2, "0")}
        </span>
        <button onClick={() => setIndex(null)} aria-label="Закрыть" className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-lime-500 hover:text-forest-950">
          <Close />
        </button>
      </div>
      <div className="relative flex flex-1 items-center justify-center px-4 sm:px-24" onClick={() => setIndex(null)}>
        <img key={p.id} src={p.src} alt={p.caption} onClick={(e) => e.stopPropagation()} className="fade-up max-h-[72vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl" />
        {(["prev", "next"] as const).map((dir) => (
          <button
            key={dir}
            onClick={(e) => {
              e.stopPropagation();
              go(dir === "next" ? 1 : -1);
            }}
            aria-label={dir === "next" ? "Следующее фото" : "Предыдущее фото"}
            className={`absolute top-1/2 hidden h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 text-white transition-all hover:border-lime-500 hover:bg-lime-500 hover:text-forest-950 sm:flex ${dir === "next" ? "right-6" : "left-6"}`}
          >
            {dir === "next" ? <ArrowRight /> : <ArrowLeft />}
          </button>
        ))}
      </div>
      <div className="p-5 text-center sm:p-8">
        <span className="text-[11px] font-bold tracking-widest text-lime-400 uppercase">{p.category}</span>
        <p className="mt-1 font-display text-lg text-white">{p.caption}</p>
        <div className="mt-4 flex justify-center gap-3 sm:hidden">
          <button onClick={() => go(-1)} aria-label="Предыдущее фото" className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white">
            <ArrowLeft />
          </button>
          <button onClick={() => go(1)} aria-label="Следующее фото" className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white">
            <ArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
}
