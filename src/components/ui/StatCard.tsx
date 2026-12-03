import type { ReactNode } from "react";
import { Icon, type IconName } from "./Icon";

type Props = {
  label: string;
  value: ReactNode;
  hint?: ReactNode;
  icon?: IconName;
  className?: string;
};

export function StatCard({ label, value, hint, icon, className = "" }: Props) {
  return (
    <div className={`surface p-5 sm:p-6 ${className}`}>
      <div className="flex items-start justify-between gap-3">
        <p className="eyebrow">{label}</p>
        {icon && (
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-paper text-stone-500">
            <Icon name={icon} className="h-3.5 w-3.5" />
          </span>
        )}
      </div>
      <p className="num mt-4 text-2xl font-semibold tracking-[-0.01em] text-ink-900">{value}</p>
      {hint && <p className="mt-1 text-[11px] leading-relaxed text-stone-500">{hint}</p>}
    </div>
  );
}
