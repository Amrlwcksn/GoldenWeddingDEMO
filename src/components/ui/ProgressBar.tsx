type Props = { value: number; label?: string; showLabel?: boolean; size?: "sm" | "md"; className?: string };

export function ProgressBar({ value, label = "Progres", showLabel = true, size = "md", className = "" }: Props) {
  const percent = Math.max(0, Math.min(100, value));
  const height = size === "sm" ? "h-1" : "h-1.5";
  return (
    <div className={`w-full ${className}`}>
      {showLabel && (
        <div className="mb-2 flex items-baseline justify-between gap-3 text-[11px] font-medium text-stone-500">
          <span className="truncate">{label}</span>
          <span className="num shrink-0 font-semibold text-ink-900">
            {percent.toLocaleString("id-ID", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%
          </span>
        </div>
      )}
      <div className={`${height} w-full overflow-hidden rounded-full bg-stone-200/70`}>
        <div
          className="h-full rounded-full bg-gold-500 transition-all duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
