import { EmptyState } from "./EmptyState";

type Item = { nama: string; progress: number };
type Props = { items: Item[]; title?: string; description?: string; className?: string };

export function ProgressChart({ items, title = "Grafik progres", description, className = "" }: Props) {
  return (
    <section className={`surface p-5 sm:p-6 ${className}`}>
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-ink-900">{title}</h2>
        <span className="text-[11px] text-stone-500">{items.length} project</span>
      </div>
      {description && <p className="mt-1 text-xs leading-relaxed text-stone-500">{description}</p>}

      {!items.length ? (
        <div className="mt-4">
          <EmptyState
            title="Belum ada data progres"
            description="Grafik akan tampil setelah project dan update progres tersedia."
            className="border-0 bg-transparent py-8"
          />
        </div>
      ) : (
        <div className="mt-6 space-y-5">
          {items.map((item) => {
            const value = Math.max(0, Math.min(100, item.progress));
            return (
              <div key={item.nama}>
                <div className="mb-2 flex items-baseline justify-between gap-3">
                  <span className="truncate text-[13px] text-stone-600">{item.nama}</span>
                  <span className="num shrink-0 text-[11px] font-semibold text-gold-800">
                    {value.toLocaleString("id-ID", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%
                  </span>
                </div>
                <div className="h-1 overflow-hidden rounded-full bg-stone-100" role="img" aria-label={`Progres ${item.nama} ${value} persen`}>
                  <div className="h-full rounded-full bg-gold-500" style={{ width: `${value}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
