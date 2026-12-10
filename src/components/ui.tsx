import type { CSSProperties, ReactNode } from "react";
import { useCountUp, useInView } from "../hooks";

export function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "article" | "section" | "header";
}) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  const style: CSSProperties = { transitionDelay: `${delay}ms` };
  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Tag ref={ref as any} style={style} className={`reveal ${inView ? "is-visible" : ""} ${className}`}>
      {children}
    </Tag>
  );
}

export function Counter({ value, suffix = "", className = "" }: { value: number; suffix?: string; className?: string }) {
  const { ref, inView } = useInView<HTMLSpanElement>({ threshold: 0.4 });
  const n = useCountUp(value, inView);
  return (
    <span ref={ref} className={className}>
      {value >= 1900 ? n : n.toLocaleString("ru-RU")}
      {suffix}
    </span>
  );
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] ${
        light ? "border-white/15 bg-white/5 text-lime-400" : "border-forest-600/15 bg-forest-600/5 text-forest-700"
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${light ? "bg-lime-500" : "bg-forest-600"}`} />
      {children}
    </span>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  text,
  light = false,
  align = "left",
}: {
  eyebrow: string;
  title: ReactNode;
  text?: string;
  light?: boolean;
  align?: "left" | "center";
}) {
  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      <Reveal>
        <Eyebrow light={light}>{eyebrow}</Eyebrow>
      </Reveal>
      <Reveal delay={80}>
        <h2
          className={`mt-5 font-display text-[2rem] leading-[1.08] font-semibold tracking-tight sm:text-5xl lg:text-[3.4rem] ${
            light ? "text-white" : "text-forest-950"
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {text && (
        <Reveal delay={160}>
          <p className={`mt-5 text-base leading-relaxed sm:text-lg ${light ? "text-white/65" : "text-forest-950/60"}`}>{text}</p>
        </Reveal>
      )}
    </div>
  );
}
