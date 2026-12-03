import type { ReactNode } from "react";
import { Icon, type IconName } from "./Icon";

type Props = { type?: "success" | "error" | "info"; children: ReactNode; className?: string };

const styles = {
  success: "border-sage-100 bg-sage-50 text-sage-700",
  error: "border-rose-200/70 bg-rose-50/60 text-rose-900",
  info: "border-stone-200/80 bg-white/60 text-stone-600",
};
const icons: Record<NonNullable<Props["type"]>, IconName> = {
  success: "check",
  error: "alert",
  info: "shield",
};

export function Alert({ type = "info", children, className = "" }: Props) {
  return (
    <div className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-[13px] leading-relaxed ${styles[type]} ${className}`}>
      <Icon name={icons[type]} className="mt-0.5 h-4 w-4 shrink-0 opacity-70" />
      <div>{children}</div>
    </div>
  );
}
