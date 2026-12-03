import type { ReactNode } from "react";

type Props = { eyebrow?: string; title: ReactNode; subtitle?: ReactNode; actions?: ReactNode; className?: string };

export function PageHeader({ eyebrow, title, subtitle, actions, className = "" }: Props) {
  return (
    <div className={`mb-7 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between ${className}`}>
      <div className="min-w-0 max-w-2xl">
        {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
        <h1 className="display text-[1.85rem] leading-[1.08] sm:text-[2.3rem]">{title}</h1>
        {subtitle && <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-stone-500">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}
