type Props = {
  light?: boolean;
  compact?: boolean;
  className?: string;
};

export function Brand({ light = false, compact = false, className = "" }: Props) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span
        className={`flex shrink-0 items-center justify-center rounded-full border font-serif tracking-[-0.04em] ${
          compact ? "h-9 w-9 text-[13px]" : "h-10 w-10 text-[15px]"
        } ${
          light
            ? "border-gold-400/30 bg-white/5 text-gold-200"
            : "border-gold-300/70 bg-gold-50 text-gold-800"
        }`}
      >
        GW
      </span>
      {!compact && (
        <span className="leading-none">
          <span className={`block font-serif text-[17px] tracking-[-0.01em] ${light ? "text-white" : "text-ink-900"}`}>
            Golden Wedding
          </span>
          <span
            className={`mt-1 block text-[9px] font-semibold uppercase tracking-[0.24em] ${
              light ? "text-gold-300/80" : "text-gold-700"
            }`}
          >
            Tracker
          </span>
        </span>
      )}
    </div>
  );
}
