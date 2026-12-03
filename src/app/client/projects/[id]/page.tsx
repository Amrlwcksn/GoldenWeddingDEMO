import Link from "next/link";
import { ClientShell } from "@/components/layout/ClientShell";
import { Alert } from "@/components/ui/Alert";
import { DateText } from "@/components/ui/DateText";
import { Icon } from "@/components/ui/Icon";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { DemoBanner } from "@/components/demo/DemoBanner";
import { clientAssignments, clientProjects, projects } from "@/data/mock";

const DEMO_NOW = Date.parse("2026-12-02T00:00:00+07:00");

export function generateStaticParams() {
  return projects.map((p) => ({ id: String(p.id) }));
}

export default async function ClientProjectDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = projects.find((p) => String(p.id) === id) ?? clientProjects[0];
  const daysToEvent = Math.max(
    0,
    Math.round((Date.parse(`${project.tanggal_acara}T00:00:00+07:00`) - DEMO_NOW) / 86_400_000),
  );

  return (
    <ClientShell>
      <DemoBanner />

      <nav className="mb-5 flex items-center gap-2 text-[11px] text-stone-500">
        <Link href="/client/dashboard" className="font-medium text-gold-700 transition hover:text-gold-900">
          Dashboard
        </Link>
        <Icon name="chevron-right" className="h-3 w-3" />
        <span className="text-stone-600">{project.kode}</span>
      </nav>

      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">Detail project</p>
          <h1 className="display mt-2 text-[2rem] leading-[1.08] sm:text-[2.6rem]">{project.nama}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-stone-500">
            <span className="flex items-center gap-1.5">
              <Icon name="calendar" className="h-4 w-4 text-gold-600" />
              <DateText value={project.tanggal_acara} />
            </span>
            <span className="flex items-center gap-1.5">
              <Icon name="map-pin" className="h-4 w-4 text-gold-600" />
              {project.lokasi}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <StatusBadge status={project.status} className="text-xs" />
          <span className="rounded-full border border-stone-200/80 bg-white/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-stone-500">
            Read-only
          </span>
        </div>
      </div>

      <section className="surface mt-6 p-5 sm:p-6">
        <div className="grid gap-6 sm:grid-cols-[1fr_auto] sm:items-center">
          <ProgressBar value={project.progress} label="Kesiapan acara (rata-rata update terlihat)" />
          <div className="flex items-center gap-7 border-t border-stone-100 pt-5 sm:border-l sm:border-t-0 sm:pl-7 sm:pt-0">
            <div>
              <p className="micro">Vendor</p>
              <p className="num mt-1 text-lg font-semibold text-ink-900">{project.vendors}</p>
            </div>
            <div>
              <p className="micro">Tamu</p>
              <p className="num mt-1 text-lg font-semibold text-ink-900">300</p>
            </div>
            <div>
              <p className="micro">Hari lagi</p>
              <p className="num mt-1 text-lg font-semibold text-ink-900">{daysToEvent}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <section className="surface p-5 sm:p-6 lg:col-span-1">
          <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-ink-900">Informasi acara</h2>
          <dl className="mt-5 space-y-4 text-[13px]">
            <div className="flex gap-3">
              <Icon name="calendar" className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
              <div>
                <dt className="text-[10px] font-medium uppercase tracking-[0.14em] text-stone-500">Tanggal acara</dt>
                <dd className="mt-1 font-medium text-ink-900">
                  <DateText value={project.tanggal_acara} />
                </dd>
              </div>
            </div>
            <div className="flex gap-3">
              <Icon name="clock" className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
              <div>
                <dt className="text-[10px] font-medium uppercase tracking-[0.14em] text-stone-500">Waktu</dt>
                <dd className="mt-1 text-stone-700">10:00 – 15:00 WIB</dd>
              </div>
            </div>
            <div className="flex gap-3">
              <Icon name="map-pin" className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
              <div>
                <dt className="text-[10px] font-medium uppercase tracking-[0.14em] text-stone-500">Lokasi</dt>
                <dd className="mt-1 leading-relaxed text-stone-700">{project.lokasi}</dd>
              </div>
            </div>
            <div className="flex gap-3">
              <Icon name="users" className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
              <div>
                <dt className="text-[10px] font-medium uppercase tracking-[0.14em] text-stone-500">Jumlah tamu</dt>
                <dd className="mt-1 text-stone-700">300 tamu</dd>
              </div>
            </div>
          </dl>

          <div className="mt-6 rounded-xl bg-gold-50/70 p-4">
            <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-800">
              <Icon name="sparkle" className="h-3.5 w-3.5" />
              Catatan untuk Anda
            </p>
            <p className="mt-2 text-[12px] leading-relaxed text-gold-900">
              Mohon konfirmasi jumlah tamu final dua minggu sebelum acara. Progres vendor akan tampil
              otomatis setelah Admin WO memperbarui.
            </p>
          </div>
        </section>

        <section className="surface overflow-hidden lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 px-5 py-4 sm:px-6">
            <div>
              <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-ink-900">Vendor terlibat</h2>
              <p className="mt-0.5 text-[11px] text-stone-500">Ringkasan vendor yang ditugaskan pada project ini.</p>
            </div>
            <span className="rounded-full bg-stone-100 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-stone-600">
              {clientAssignments.length} vendor
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-[13px]">
              <thead>
                <tr className="border-b border-stone-100 text-[10px] uppercase tracking-[0.14em] text-stone-500">
                  <th className="px-5 py-3 font-medium sm:px-6">Vendor / Layanan</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium">Progres</th>
                  <th className="px-5 py-3 pr-5 font-medium sm:pr-6">Target</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100/80">
                {clientAssignments.map((a) => (
                  <tr key={a.id} className="align-top transition hover:bg-paper/60">
                    <td className="px-5 py-4 sm:px-6">
                      <p className="font-medium text-ink-900">{a.vendor}</p>
                      <p className="text-[11px] text-stone-500">{a.layanan}</p>
                      <Link
                        href="/client/payments"
                        className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-gold-700 transition hover:text-gold-900"
                      >
                        Lihat pembayaran
                        <Icon name="arrow-right" className="h-3 w-3" />
                      </Link>
                    </td>
                    <td className="px-5 py-4">
                      <StatusBadge status={a.status} />
                      <p className="mt-1.5 text-[10px] text-stone-500">
                        Booking <DateText value={a.kesepakatan} />
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      <ProgressBar value={a.progress} label="Terlihat" size="sm" showLabel={false} />
                      <p className="num mt-1.5 text-[11px] font-semibold text-gold-800">
                        {a.progress.toLocaleString("id-ID", { minimumFractionDigits: 0 })}%
                      </p>
                    </td>
                    <td className="px-5 py-4 text-[11px] text-stone-600">
                      <p>Mulai <DateText value={a.mulai} /></p>
                      <p className="mt-0.5">Selesai <DateText value={a.selesai} /></p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <Alert type="info" className="mt-6">
        Halaman ini bersifat read-only. Untuk perubahan data acara atau vendor, silakan hubungi Admin WO.
      </Alert>
    </ClientShell>
  );
}
