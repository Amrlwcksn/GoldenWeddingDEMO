type Props = { status?: string | null; label?: string | null; className?: string };

const labels: Record<string, string> = {
  draft: "Draf", planning: "Perencanaan", berjalan: "Berjalan", selesai: "Selesai", dibatalkan: "Dibatalkan",
  pending: "Menunggu", confirmed: "Terkonfirmasi", cancelled: "Dibatalkan", completed: "Selesai",
  belum_mulai: "Belum Mulai", proses: "Proses", revisi: "Revisi",
  belum_bayar: "Belum Bayar", sebagian: "Sebagian", lunas: "Lunas", jatuh_tempo: "Jatuh Tempo", terlambat: "Terlambat",
};

const tones: Record<string, string> = {
  selesai: "bg-sage-50 text-sage-700",
  lunas: "bg-sage-50 text-sage-700",
  completed: "bg-sage-50 text-sage-700",
  confirmed: "bg-sage-50 text-sage-700",
  proses: "bg-clay-50 text-clay-700",
  sebagian: "bg-clay-50 text-clay-700",
  jatuh_tempo: "bg-clay-50 text-clay-700",
  berjalan: "bg-clay-50 text-clay-700",
  revisi: "bg-clay-50 text-clay-700",
  terlambat: "bg-rose-50 text-rose-700",
  cancelled: "bg-rose-50 text-rose-700",
  dibatalkan: "bg-rose-50 text-rose-700",
  belum_bayar: "bg-rose-50 text-rose-700",
  pending: "bg-stone-100 text-stone-600",
  draft: "bg-stone-100 text-stone-600",
  belum_mulai: "bg-stone-100 text-stone-600",
  planning: "bg-stone-100 text-stone-600",
};

export function StatusBadge({ status, label, className = "" }: Props) {
  if (!status) return null;
  const text = label ?? labels[status] ?? status.replace(/_/g, " ").replace(/\b\w/g, (m) => m.toUpperCase());
  const tone = tones[status] ?? "bg-stone-100 text-stone-600";
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium ${tone} ${className}`}>
      <span className="h-1 w-1 rounded-full bg-current opacity-60" />
      {text}
    </span>
  );
}
