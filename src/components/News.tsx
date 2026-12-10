import { useState } from "react";
import { useStore } from "../store";
import { Reveal, SectionTitle } from "./ui";
import { ArrowUpRight, Calendar, Pin, VK } from "./Icons";

type Tab = "news" | "events";

const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("ru-RU", { day: "numeric", month: "long" });
const formatWeekday = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("ru-RU", { weekday: "short" });

export function News() {
  const { content } = useStore();
  const [tab, setTab] = useState<Tab>("news");
  const events = content.events
    .filter((e) => e.published)
    .slice()
    .sort((a, b) => a.date.localeCompare(b.date));

  const vk = content.vk;
  const vkWallSrc = vk.groupId
    ? `https://vk.com/widget_community.php?app=0&width=360&_ver=1&gid=${encodeURIComponent(vk.groupId)}&mode=2&norealtime=1&color1=FFFFFF&color2=072414&color3=117a3a&class_name=&height=420&url=${encodeURIComponent(vk.url)}`
    : "";

  return (
    <section id="news" className="relative py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionTitle
            eyebrow="Жизнь медиацентра"
            title={<>Новости и события</>}
            text="Новости колледжа публикуются в нашем официальном сообществе ВКонтакте. Здесь же — ближайшие события."
          />
          <Reveal delay={150}>
            <div role="tablist" className="relative inline-grid grid-cols-2 rounded-full bg-cream-200/70 p-1.5">
              <span
                aria-hidden
                className={`absolute top-1.5 bottom-1.5 left-1.5 w-[calc(50%-6px)] rounded-full bg-forest-950 shadow-lg transition-transform duration-500 ease-out-expo ${
                  tab === "events" ? "translate-x-full" : ""
                }`}
              />
              {(
                [
                  ["news", "Новости"],
                  ["events", "События"],
                ] as const
              ).map(([k, label]) => (
                <button
                  key={k}
                  role="tab"
                  aria-selected={tab === k}
                  onClick={() => setTab(k)}
                  className={`relative z-10 px-6 py-2.5 text-sm font-bold transition-colors duration-300 sm:px-8 ${tab === k ? "text-white" : "text-forest-950/60 hover:text-forest-950"}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        {tab === "news" ? (
          <Reveal key="news" className="mt-12">
            <div className="overflow-hidden rounded-[32px] border border-forest-950/8 bg-white shadow-[0_20px_60px_-30px_rgba(4,23,12,0.25)]">
              <div className="grid lg:grid-cols-[1fr_400px]">
                <div className="grain relative overflow-hidden bg-forest-950 p-7 text-white sm:p-10 lg:p-12">
                  <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-forest-600/30 blur-3xl" />
                  <div aria-hidden className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-lime-500/10 blur-3xl" />
                  <div className="relative">
                    <div className="flex items-center gap-3">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0077FF] text-white">
                        <VK width={24} height={24} />
                      </span>
                      <div>
                        <div className="text-[11px] font-bold tracking-[0.16em] text-lime-400 uppercase">ВКонтакте</div>
                        <div className="font-display text-lg font-semibold">{vk.title}</div>
                      </div>
                    </div>

                    <h3 className="mt-8 max-w-lg font-display text-2xl leading-tight font-semibold sm:text-4xl">
                      Все новости колледжа — <span className="brand-text">в нашем сообществе</span>
                    </h3>
                    <p className="mt-4 max-w-md text-white/65">
                      Подписывайтесь на {vk.handle}, чтобы первыми видеть новости, анонсы и фотографии из жизни колледжа.
                    </p>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                      <a
                        href={vk.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center justify-center gap-3 rounded-full bg-lime-500 py-3 pr-3 pl-6 font-bold text-forest-950 transition-all hover:bg-lime-400"
                      >
                        <VK width={18} height={18} />
                        Подписаться
                        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-forest-950 text-lime-400 transition-transform duration-500 group-hover:rotate-45">
                          <ArrowUpRight width={16} height={16} />
                        </span>
                      </a>
                      <a
                        href={vk.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold transition-colors hover:bg-white/10"
                      >
                        Открыть группу
                      </a>
                    </div>

                    <div className="mt-10 flex items-center gap-3 border-t border-white/10 pt-6 text-sm text-white/50">
                      <span className="inline-block h-2 w-2 rounded-full bg-lime-500" />
                      Публикации выходят в официальном сообществе колледжа
                    </div>
                  </div>
                </div>

                <div className="flex flex-col bg-[#f5f7f8]">
                  {vkWallSrc ? (
                    <div className="hidden min-h-[440px] flex-1 sm:block">
                      <iframe
                        key={vkWallSrc}
                        title="Лента сообщества ВКонтакте"
                        src={vkWallSrc}
                        className="h-full min-h-[440px] w-full"
                        loading="lazy"
                        scrolling="no"
                        allow="clipboard-write"
                      />
                    </div>
                  ) : (
                    <div className="hidden min-h-[420px] flex-1 items-center justify-center p-8 text-center sm:flex">
                      <div>
                        <VK width={40} height={40} className="mx-auto text-[#0077FF]" />
                        <p className="mt-4 text-sm text-forest-950/55">
                          Укажите ID сообщества в настройках, чтобы здесь появилась лента.
                        </p>
                      </div>
                    </div>
                  )}

                  <a
                    href={vk.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0077FF] to-[#0058be] px-6 py-12 text-center text-white sm:hidden"
                  >
                    <VK width={40} height={40} />
                    <span className="font-display text-xl font-semibold">Новости во ВКонтакте</span>
                    <span className="max-w-[260px] text-sm leading-relaxed text-white/80">
                      Откройте сообщество {vk.handle}, чтобы читать публикации и смотреть фото.
                    </span>
                    <span className="mt-1 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#0058be]">
                      Открыть ВКонтакте <ArrowUpRight width={15} height={15} />
                    </span>
                  </a>

                  <div className="flex items-center justify-between gap-2 border-t border-forest-950/8 bg-white px-4 py-3 text-xs text-forest-950/55">
                    <span className="truncate">{vk.title}</span>
                    <a href={vk.url} target="_blank" rel="noopener noreferrer" className="shrink-0 font-semibold text-[#0077FF]">
                      {vk.handle}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        ) : (
          <div key="events" className="mt-12">
            {events.length === 0 ? (
              <Reveal>
                <div className="rounded-[28px] border border-dashed border-forest-950/15 bg-white/60 px-6 py-14 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-forest-950 text-lime-400">
                    <Calendar width={28} height={28} />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold text-forest-950">Событий пока нет</h3>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-forest-950/55">
                    Когда появятся мероприятия, они будут отображаться здесь. Добавить событие можно в панели администратора.
                  </p>
                </div>
              </Reveal>
            ) : (
              <ul className="divide-y divide-forest-950/8 border-y border-forest-950/8">
                {events.map((e, i) => (
                  <li key={e.id} className="fade-up" style={{ animationDelay: `${i * 70}ms` }}>
                    <div className="group relative isolate grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-3 py-5 transition-all duration-500 sm:grid-cols-[auto_1fr_auto] sm:gap-x-8 sm:py-7 md:px-5">
                      <span aria-hidden className="absolute inset-0 -z-10 origin-bottom scale-y-0 rounded-3xl bg-forest-950 transition-transform duration-500 ease-out-expo md:group-hover:scale-y-100" />
                      <div className="flex h-[74px] w-[74px] flex-col items-center justify-center rounded-2xl bg-cream-200/70 transition-colors duration-500 sm:h-24 sm:w-24 md:group-hover:bg-lime-500">
                        <span className="font-display text-xl font-semibold text-forest-950 sm:text-3xl">{new Date(e.date + "T00:00").getDate()}</span>
                        <span className="text-[11px] font-semibold text-forest-950/60 sm:text-xs">{formatDate(e.date).split(" ").slice(1).join(" ")}</span>
                      </div>
                      <div>
                        <span className="text-[11px] font-bold tracking-[0.12em] text-forest-600 uppercase transition-colors md:group-hover:text-lime-400 sm:text-xs">{e.type}</span>
                        <h3 className="mt-1 font-display text-base leading-snug font-semibold text-forest-950 transition-colors sm:text-2xl md:group-hover:text-white">{e.title}</h3>
                        <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs text-forest-950/55 transition-colors sm:text-sm md:group-hover:text-white/60">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar width={15} height={15} /> {formatWeekday(e.date)}, {e.time}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Pin width={15} height={15} /> {e.place}
                          </span>
                        </div>
                        {e.description && <p className="mt-2 line-clamp-2 max-w-2xl text-[13px] text-forest-950/50 transition-colors md:group-hover:text-white/50">{e.description}</p>}
                      </div>
                      <a
                        href="#contacts"
                        className="col-span-2 inline-flex w-fit items-center gap-2 rounded-full border border-forest-950/15 px-5 py-2.5 text-sm font-semibold text-forest-950 transition-all duration-500 sm:col-span-1 md:group-hover:border-lime-500 md:group-hover:bg-lime-500"
                      >
                        Связаться <ArrowUpRight width={16} height={16} />
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
