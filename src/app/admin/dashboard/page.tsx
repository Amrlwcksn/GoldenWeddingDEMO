import Link from "next/link";
import { AdminShell } from "@/components/layout/AdminShell";
import { ActivityFeed } from "@/components/ui/ActivityFeed";
import { Alert } from "@/components/ui/Alert";
import { DateText } from "@/components/ui/DateText";
import { Icon } from "@/components/ui/Icon";
import { Money } from "@/components/ui/Money";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProgressChart } from "@/components/ui/ProgressChart";
import { StatLedger } from "@/components/ui/StatLedger";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { DemoBanner } from "@/components/demo/DemoBanner";
import { activities, adminKpi, adminDuePayments, projects } from "@/data/mock";

export default function AdminDashboard() {
  const upcoming = projects
    .filter((p) => p.status !== "selesai" && p.status !== "dibatalkan")
    .slice(0, 3);

  const ledger = [
    { label: "Client", value: adminKpi.clients.toLocaleString("id-ID"), hint: "Akun client terdaftar" },
    {
      label: "Project aktif",
      value: `${adminKpi.activeProjects} / ${adminKpi.projects}`,
      hint: "Sedang berjalan",
    },
    { label: "Vendor", value: adminKpi.vendors.toLocaleString("id-ID"), hint: "Siap di-assign" },
    {
      label: "Assignment",
      value: adminKpi.assignments.toLocaleString("id-ID"),
      hint: "Vendor pada project",
    },
  ];

  const money = [
    {
      label: "Nilai paket",
      value: <Money value={adminKpi.packageValue} />,
      hint: "Total nilai paket client",
    },
    {
      label: "Diterima dari client",
      value: <Money value={adminKpi.packagePaid} />,
      hint: "Termin paket yang sudah dibayar",
    },
    {
      label: "Sisa tagihan",
      value: <Money value={adminKpi.packageSisa} />,
      hint: "Termin paket yang belum dibayar",
    },
  ];

  return (
    <AdminShell title="Dashboard">
      <DemoBanner />

      <PageHeader
        eyebrow="Rabu, 2 Desember 2026"
        title="Dashboard operasional"
        subtitle="Ringkasan project, vendor, dan pembayaran yang perlu perhatian hari ini."
        actions={
          <>
            <Link href="/admin/reports" className="btn-primary">
              Buka laporan
              <Icon name="arrow-right" className="h-4 w-4" />
            </Link>
            <span className="inline-flex items-center gap-2 rounded-full border border-stone-200/80 bg-white/60 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-stone-500">
              <span className="h-1.5 w-1.5 rounded-full bg-sage-600" />
              Sistem aktif
            </span>
          </>
        }
      />

      <StatLedger items={ledger} />

      <section className="surface mt-4 overflow-hidden">
        <div className="grid grid-cols-1 gap-px bg-stone-100 sm:grid-cols-3">
          {money.map((item) => (
            <div key={item.label} className="bg-white p-5 sm:p-6">
              <p className="eyebrow">{item.label}</p>
              <p className="num mt-3 text-xl font-semibold tracking-[-0.01em] text-ink-900 sm:text-2xl">
                {item.value}
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-stone-500">{item.hint}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.55fr_1fr]">
        <div className="min-w-0 space-y-6">
          <section className="surface overflow-hidden">
            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-stone-100 px-5 py-4 sm:px-6">
              <div>
                <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-ink-900">Project mendatang</h2>
                <p className="mt-0.5 text-xs text-stone-500">Diurutkan dari tanggal acara terdekat.</p>
              </div>
              <span className="rounded-full bg-stone-100 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-stone-600">
                {upcoming.length} project
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-[13px]">
                <thead>
                  <tr className="border-b border-stone-100 text-[10px] uppercase tracking-[0.14em] text-stone-500">
                    <th className="px-5 py-3 font-medium sm:px-6">Project</th>
                    <th className="px-4 py-3 font-medium">Client</th>
                    <th className="px-4 py-3 font-medium">Tanggal</th>
                    <th className="px-4 py-3 pr-5 font-medium sm:pr-6">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100/80">
                  {upcoming.map((p) => (
                    <tr key={p.id} className="transition hover:bg-paper/60">
                      <td className="px-5 py-4 sm:px-6">
                        <p className="font-medium text-ink-900">{p.nama}</p>
                        <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wide text-stone-500">
                          {p.kode}
                        </p>
                      </td>
                      <td className="px-4 py-4 text-stone-600">{p.client}</td>
                      <td className="px-4 py-4 text-stone-600">
                        <DateText value={p.tanggal_acara} />
                      </td>
                      <td className="px-4 py-4 pr-5 sm:pr-6">
                        <StatusBadge status={p.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <ProgressChart
            items={projects.map((p) => ({ nama: p.nama, progress: p.progress }))}
            title="Grafik progres project"
            description="Rata-rata progres terlihat dari project terbaru."
          />

          <ActivityFeed
            items={activities}
            title="Aktivitas terbaru"
            description="Update terkini dari data transaksi."
          />
        </div>

        <aside className="min-w-0 space-y-6">
          <section className="surface p-5 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-ink-900">Progres vendor</h2>
                <p className="mt-0.5 text-xs text-stone-500">Berdasarkan update yang terlihat.</p>
              </div>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-paper text-gold-700">
                <Icon name="chart" className="h-4 w-4" />
              </span>
            </div>

            <p className="num mt-5 text-[2rem] font-semibold tracking-[-0.02em] text-ink-900">
              {adminKpi.rataProgress.toLocaleString("id-ID", { minimumFractionDigits: 1 })}%
            </p>
            <p className="text-[11px] text-stone-500">Rata-rata keseluruhan</p>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-stone-100">
              <div className="h-full rounded-full bg-gold-500" style={{ width: `${adminKpi.rataProgress}%` }} />
            </div>

            <div className="mt-5 flex items-baseline justify-between gap-3 text-[11px] text-stone-500">
              <span>Dibayar ke vendor</span>
              <span className="num font-semibold text-ink-900">
                <Money value={adminKpi.vendorDibayar} />
              </span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-stone-100">
              <div
                className="h-full rounded-full bg-sage-600"
                style={{ width: `${Math.round((adminKpi.vendorDibayar / adminKpi.vendorNilai) * 100)}%` }}
              />
            </div>
            <p className="mt-1 text-[11px] text-stone-500">
              dari <Money value={adminKpi.vendorNilai} /> nilai vendor
            </p>

            <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-xl bg-stone-100">
              <div className="bg-white p-3 text-center">
                <dt className="micro">Assignment</dt>
                <dd className="num mt-1.5 text-lg font-semibold text-ink-900">{adminKpi.assignments}</dd>
              </div>
              <div className="bg-white p-3 text-center">
                <dt className="micro">Terlambat</dt>
                <dd
                  className={`num mt-1.5 text-lg font-semibold ${
                    adminKpi.terlambat > 0 ? "text-clay-700" : "text-ink-900"
                  }`}
                >
                  {adminKpi.terlambat}
                </dd>
              </div>
            </dl>
          </section>

          <section className="surface overflow-hidden">
            <div className="flex items-start justify-between gap-3 border-b border-stone-100 px-5 py-4">
              <div>
                <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-ink-900">
                  Pembayaran jatuh tempo
                </h2>
                <p className="mt-0.5 text-xs text-stone-500">Termin yang perlu ditindaklanjuti.</p>
              </div>
              <span className="rounded-full bg-clay-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-clay-700">
                {adminDuePayments.length}
              </span>
            </div>
            {adminDuePayments.length === 0 ? (
              <p className="px-5 py-6 text-center text-xs text-stone-500">Tidak ada termin jatuh tempo.</p>
            ) : (
              <ul className="divide-y divide-stone-100/80">
                {adminDuePayments.map((p) => (
                  <li key={p.id} className="px-5 py-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="text-[13px] font-medium text-ink-900">
                        Termin {p.termin} dari {p.total_termin}
                      </p>
                      <p className="num text-[13px] font-semibold text-ink-900">
                        <Money value={p.sisa} />
                      </p>
                    </div>
                    <p className="mt-0.5 text-[11px] text-stone-500">{p.project}</p>
                    <p className="mt-2 flex items-center gap-1.5 text-[11px] font-medium text-clay-700">
                      <Icon name="clock" className="h-3.5 w-3.5" />
                      <DateText value={p.jatuh_tempo} />
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <Alert type="info">
            Mode demo: modul Client, Project, dan Vendor di sidebar ditampilkan sebagai placeholder visual.
          </Alert>
        </aside>
      </div>
    </AdminShell>
  );
}
