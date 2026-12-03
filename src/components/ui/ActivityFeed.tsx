import { EmptyState } from "./EmptyState";
import { formatDateTime } from "@/lib/format";
import { Icon, type IconName } from "./Icon";

type Activity = { jenis: "progres" | "dokumen" | "pembayaran"; waktu: string; project: string; vendor?: string; client?: string; judul: string; deskripsi?: string; tersembunyi?: boolean };
type Props = { items: Activity[]; title?: string; description?: string; className?: string };

const meta: Record<string, { label: string; icon: IconName }> = {
  progres: { label: "Progres", icon: "chart" },
  dokumen: { label: "Dokumen", icon: "document" },
  pembayaran: { label: "Pembayaran", icon: "banknote" },
};

export function ActivityFeed({ items, title = "Aktivitas terbaru", description, className = "" }: Props) {
  return (
    <section className={`surface p-5 sm:p-6 ${className}`}>
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-ink-900">{title}</h2>
        <span className="text-[11px] text-stone-500">{items.length} aktivitas</span>
      </div>
      {description && <p className="mt-1 text-xs leading-relaxed text-stone-500">{description}</p>}

      {!items.length ? (
        <div className="mt-4">
          <EmptyState
            title="Belum ada aktivitas"
            description="Update progres, dokumen, dan pembayaran akan tampil di sini."
            className="border-0 bg-transparent py-8"
          />
        </div>
      ) : (
        <ol className="mt-5 space-y-0">
          {items.map((activity, idx) => {
            const info = meta[activity.jenis] ?? { label: activity.jenis, icon: "sparkle" as IconName };
            const last = idx === items.length - 1;
            return (
              <li key={idx} className="relative flex gap-3.5 pb-5 last:pb-0">
                {!last && <span className="absolute left-[15px] top-9 h-[calc(100%-1.5rem)] w-px bg-stone-200/80" />}
                <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-stone-200/80 bg-paper text-stone-500">
                  <Icon name={info.icon} className="h-3.5 w-3.5" />
                </span>
                <div className="min-w-0 flex-1 pt-0.5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-700">{info.label}</span>
                    <span className="text-[11px] text-stone-300">·</span>
                    <time className="text-[11px] text-stone-500">{formatDateTime(activity.waktu)}</time>
                    {activity.tersembunyi && (
                      <span className="rounded-full bg-clay-50 px-1.5 py-0.5 text-[10px] font-medium text-clay-700">Internal</span>
                    )}
                  </div>
                  <p className="mt-1 text-[13px] font-medium leading-snug text-ink-900">{activity.judul}</p>
                  {activity.deskripsi && <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-stone-500">{activity.deskripsi}</p>}
                  <p className="mt-1.5 text-[11px] text-stone-500">
                    {activity.project}
                    {activity.vendor ? ` · ${activity.vendor}` : ""}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}
