import { useEffect, type ReactNode } from "react";
import type { RequestStatus } from "../store";
import { ArrowUpRight, Close, Search } from "../components/Icons";

/* ------------------------------- icons ------------------------------- */
const svg = (d: ReactNode, extra?: string) => (props: { width?: number; height?: number; className?: string }) => (
  <svg
    width={props.width ?? 20}
    height={props.height ?? 20}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={props.className}
    aria-hidden
  >
    {d}
    {extra}
  </svg>
);

export const IcoGrid = svg(
  <>
    <rect x="3" y="3" width="7" height="7" rx="1.5" />
    <rect x="14" y="3" width="7" height="7" rx="1.5" />
    <rect x="3" y="14" width="7" height="7" rx="1.5" />
    <rect x="14" y="14" width="7" height="7" rx="1.5" />
  </>,
);
export const IcoInbox = svg(
  <>
    <path d="M4 13h4l2 3h4l2-3h4" />
    <path d="M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" />
  </>,
);
export const IcoCalendar = svg(
  <>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M3 10h18M8 3v4M16 3v4" />
  </>,
);
export const IcoUsers = svg(
  <>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6" />
    <path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14c2.1.7 3.5 2.6 3.5 5" />
  </>,
);
export const IcoImage = svg(
  <>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <circle cx="8.5" cy="9.5" r="1.5" />
    <path d="m4 17 5-5 4 4 3-3 4 4" />
  </>,
);
export const IcoPhone = svg(
  <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
);
export const IcoChart = svg(
  <>
    <path d="M4 20V4M4 20h16" />
    <path d="M8 16v-5M12 16V7M16 16v-8M20 16v-3" />
  </>,
);
export const IcoGear = svg(
  <>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2 2 2 0 1 1-4 0 1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3 15a2 2 0 1 1 0-4 1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 10 4.1a2 2 0 1 1 4 0 1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 21 11a2 2 0 1 1 0 4 1.7 1.7 0 0 0-1.6 0Z" />
  </>,
);
export const IcoPlus = svg(<path d="M12 5v14M5 12h14" />);
export const IcoEdit = svg(<path d="M4 20h4l11-11a2.8 2.8 0 0 0-4-4L4 16v4ZM13.5 6.5l4 4" />);
export const IcoTrash = svg(<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5" />);
export const IcoLogout = svg(
  <>
    <path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3" />
    <path d="M10 8l-4 4 4 4M6 12h10" />
  </>,
);
export const IcoUpload = svg(
  <>
    <path d="M12 16V4M8 8l4-4 4 4" />
    <path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
  </>,
);
export const IcoCheck = svg(<path d="m5 12 5 5 9-10" />);
export const IcoMenu = svg(<path d="M4 7h16M4 12h16M4 17h16" />);
export const IcoExternal = svg(<path d="M7 17 17 7M8 7h9v9" />);
export const IcoEye = svg(
  <>
    <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
    <circle cx="12" cy="12" r="2.5" />
  </>,
);
export const IcoLock = svg(
  <>
    <rect x="4" y="10" width="16" height="11" rx="2" />
    <path d="M8 10V7a4 4 0 0 1 8 0v3M12 15v2" />
  </>,
);

/* ----------------------------- primitives ---------------------------- */

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-3xl border border-forest-950/7 bg-white p-5 shadow-[0_10px_40px_-30px_rgba(4,23,12,0.4)] sm:p-6 ${className}`}>{children}</div>;
}

export function SectionHead({ title, text, action }: { title: string; text?: string; action?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <h2 className="font-display text-2xl font-semibold text-forest-950 sm:text-[1.7rem]">{title}</h2>
        {text && <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-forest-950/55">{text}</p>}
      </div>
      {action && <div className="flex flex-wrap gap-2">{action}</div>}
    </div>
  );
}

export function Btn({
  children,
  onClick,
  variant = "primary",
  size = "md",
  type = "button",
  disabled,
  className = "",
  href,
  target,
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "dark" | "ghost" | "danger" | "soft";
  size?: "sm" | "md";
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
  href?: string;
  target?: string;
}) {
  const styles = {
    primary: "bg-lime-500 text-forest-950 hover:bg-lime-400",
    dark: "bg-forest-950 text-white hover:bg-forest-800",
    ghost: "border border-forest-950/12 text-forest-950 hover:bg-forest-950/5",
    soft: "bg-forest-600/8 text-forest-800 hover:bg-forest-600/15",
    danger: "bg-red-50 text-red-700 hover:bg-red-100 border border-red-200",
  }[variant];
  const sizes = size === "sm" ? "px-3.5 py-2 text-[13px]" : "px-5 py-2.5 text-sm";
  const cls = `inline-flex items-center justify-center gap-2 rounded-full font-bold transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-50 ${styles} ${sizes} ${className}`;
  if (href)
    return (
      <a href={href} target={target} rel={target === "_blank" ? "noopener noreferrer" : undefined} className={cls}>
        {children}
      </a>
    );
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={cls}>
      {children}
    </button>
  );
}

export function Label({ children }: { children: ReactNode }) {
  return <span className="mb-1.5 block text-xs font-bold tracking-wide text-forest-950/55 uppercase">{children}</span>;
}

const inputCls =
  "w-full rounded-xl border border-forest-950/12 bg-cream-50 px-3.5 py-2.5 text-sm text-forest-950 outline-none transition-colors placeholder:text-forest-950/30 focus:border-forest-600 focus:bg-white";

export function TextInput({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required,
  hint,
  autoComplete,
}: {
  label?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
  hint?: string;
  autoComplete?: string;
}) {
  return (
    <label className="block">
      {label && <Label>{label}</Label>}
      <input
        type={type}
        value={value}
        required={required}
        autoComplete={autoComplete}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={inputCls}
      />
      {hint && <span className="mt-1.5 block text-xs text-forest-950/45">{hint}</span>}
    </label>
  );
}

export function TextArea({
  label,
  value,
  onChange,
  rows = 4,
  placeholder,
}: {
  label?: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
  placeholder?: string;
}) {
  return (
    <label className="block">
      {label && <Label>{label}</Label>}
      <textarea
        value={value}
        rows={rows}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`${inputCls} resize-y`}
      />
    </label>
  );
}

export function SearchInput({ value, onChange, placeholder = "Поиск" }: { value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <label className="relative block">
      <Search className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-forest-950/35" width={17} height={17} />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-full border border-forest-950/10 bg-white py-2.5 pr-4 pl-10 text-sm outline-none transition-colors focus:border-forest-600"
      />
    </label>
  );
}

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <label className="flex cursor-pointer items-center gap-3">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-300 ${checked ? "bg-forest-600" : "bg-forest-950/15"}`}
      >
        <span className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-all duration-300 ${checked ? "left-6" : "left-1"}`} />
      </button>
      <span className="text-sm text-forest-950/65">{label}</span>
    </label>
  );
}

export function Flash({ message, tone = "success", onClose }: { message: string; tone?: "success" | "error" | "info"; onClose?: () => void }) {
  const tones = {
    success: "border-forest-600/20 bg-forest-600/8 text-forest-800",
    error: "border-red-200 bg-red-50 text-red-700",
    info: "border-lime-500/30 bg-lime-500/10 text-forest-800",
  }[tone];
  useEffect(() => {
    if (!onClose) return;
    const t = setTimeout(onClose, 4000);
    return () => clearTimeout(t);
  }, [onClose, message]);
  return (
    <div className={`mb-5 flex items-start gap-3 rounded-2xl border px-4 py-3 text-sm font-medium ${tones}`} role="status">
      <IcoCheck width={18} height={18} className="mt-0.5 shrink-0" />
      <span className="flex-1">{message}</span>
      {onClose && (
        <button onClick={onClose} aria-label="Скрыть" className="opacity-50 transition-opacity hover:opacity-100">
          <Close width={16} height={16} />
        </button>
      )}
    </div>
  );
}

export function StatusBadge({ status }: { status: RequestStatus }) {
  const map = {
    new: { label: "Новая", cls: "bg-lime-500/20 text-forest-800" },
    in_progress: { label: "В работе", cls: "bg-amber-100 text-amber-800" },
    done: { label: "Завершена", cls: "bg-forest-950/7 text-forest-950/55" },
  }[status];
  return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold whitespace-nowrap ${map.cls}`}><span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />{map.label}</span>;
}

export function Modal({
  open,
  onClose,
  title,
  children,
  wide = false,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  wide?: boolean;
}) {
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center p-0 sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label={title}>
      <div className="absolute inset-0 bg-forest-950/60 backdrop-blur-sm" onClick={onClose} />
      <div className={`fade-up relative max-h-[92vh] w-full overflow-y-auto rounded-t-[28px] bg-white shadow-2xl sm:rounded-[28px] ${wide ? "sm:max-w-3xl" : "sm:max-w-xl"}`}>
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-forest-950/8 bg-white/95 px-5 py-4 backdrop-blur sm:px-7">
          <h3 className="font-display text-lg font-semibold text-forest-950 sm:text-xl">{title}</h3>
          <button onClick={onClose} aria-label="Закрыть" className="flex h-10 w-10 items-center justify-center rounded-full bg-forest-950/5 transition-colors hover:bg-forest-950 hover:text-white">
            <Close width={18} height={18} />
          </button>
        </div>
        <div className="p-5 sm:p-7">{children}</div>
      </div>
    </div>
  );
}

export function Empty({
  title,
  text,
  icon,
  action,
}: {
  title: string;
  text: string;
  icon?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-forest-950/15 bg-cream-50 px-6 py-14 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-forest-950 text-lime-400">{icon ?? <IcoInbox />}</span>
      <h3 className="mt-4 font-display text-lg font-semibold text-forest-950">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-forest-950/55">{text}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function Kpi({ label, value, note, icon, tone = "light" }: { label: string; value: string | number; note?: string; icon: ReactNode; tone?: "light" | "dark" | "lime" }) {
  const cls = {
    light: "bg-white border-forest-950/7 text-forest-950",
    dark: "bg-forest-950 border-transparent text-white",
    lime: "bg-lime-500 border-transparent text-forest-950",
  }[tone];
  return (
    <div className={`rounded-3xl border p-5 transition-transform duration-300 hover:-translate-y-0.5 ${cls}`}>
      <div className="flex items-start justify-between gap-3">
        <span className={`text-xs font-bold tracking-wide uppercase ${tone === "light" ? "text-forest-950/45" : tone === "dark" ? "text-white/50" : "text-forest-950/60"}`}>{label}</span>
        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${tone === "light" ? "bg-cream-100 text-forest-700" : tone === "dark" ? "bg-white/10 text-lime-400" : "bg-forest-950 text-lime-400"}`}>{icon}</span>
      </div>
      <div className="mt-4 font-display text-3xl font-semibold tabular-nums sm:text-[2rem]">{value}</div>
      {note && <div className={`mt-1.5 text-xs ${tone === "light" ? "text-forest-950/45" : "text-white/45"}`}>{note}</div>}
    </div>
  );
}

export function PageLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-700 hover:text-forest-950">
      {children} <ArrowUpRight width={14} height={14} />
    </a>
  );
}
