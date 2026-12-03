import type { ReactNode } from "react";
import { Icon } from "./Icon";

type Props = { title?: string; description?: string; action?: ReactNode; className?: string };

export function EmptyState({ title = "Belum ada data", description, action, className = "" }: Props) {
  return (
    <div className={`flex flex-col items-center justify-center rounded-2xl border border-dashed border-stone-300/80 bg-white/40 px-6 py-12 text-center ${className}`}>
      <Icon name="sparkle" className="h-4 w-4 text-gold-500" />
      <h3 className="display mt-3 text-xl">{title}</h3>
      {description && <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-stone-500">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
