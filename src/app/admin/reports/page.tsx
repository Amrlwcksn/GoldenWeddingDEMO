"use client";
import { useMemo, useState } from "react";
import { AdminShell } from "@/components/layout/AdminShell";
import { ActivityFeed } from "@/components/ui/ActivityFeed";
import { Alert } from "@/components/ui/Alert";
import { DateText } from "@/components/ui/DateText";
import { EmptyState } from "@/components/ui/EmptyState";
import { Icon } from "@/components/ui/Icon";
import { Money } from "@/components/ui/Money";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProgressChart } from "@/components/ui/ProgressChart";
import { StatLedger } from "@/components/ui/StatLedger";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { DemoBanner } from "@/components/demo/DemoBanner";
import { useDemoToast } from "@/components/demo/DemoAction";
import { activities, adminKpi, adminPaymentRows, adminReportRows, adminDuePayments, projects } from "@/data/mock";

const types = [
  { key: "progres", label: "Progres Vendor" },
  { key: "pembayaran", label: "Pembayaran" },
  { key: "aktivitas", label: "Aktivitas" },
] as const;

type TypeKey = (typeof types)[number]["key"];

function projectParts(value: string) {
  const space = value.indexOf(" ");
  if (space === -1) return { code: "", name: value };
  return { code: value.slice(0, space), name: value.slice(space + 1) };
}

export default function AdminReportsPage() {
  const [type, setType] = useState<TypeKey>("progres");
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const { show, node } = useDemoToast();

  const rows = useMemo(
    () =>
      adminReportRows.filter((r) => {
        const text = `${r.project} ${r.client} ${r.vendor} ${r.layanan}`.toLowerCase();
        return (!q || text.includes(q.toLowerCase())) && (!status || r.status === status);
      }),
    [q, status],
  );

  const paymentRows = useMemo(
    () =>
      adminPaymentRows.filter((p) => {
        const text = `${p.project} ${p.termin}`.toLowerCase();
        return (!q || text.includes(q.toLowerCase())) && (!status || p.status === status);
      }),
    [q, status],
  );

  const activityRows = useMemo(
    () =>
      activities.filter((a) =>
        !q ? true : `${a.judul} ${a.project} ${a.vendor ?? ""}`.toLowerCase().includes(q.toLowerCase()),
      ),
    [q],
  );

  const currentCount =
    type === "progres" ? rows.length : type === "pembayaran" ? paymentRows.length : activityRows.length;
  const activeLabel = types.find((t) => t.key === type)?.label;

  const ledger = [
    {
      label: "Project aktif",
      value: `${adminKpi.activeProjects} / ${adminKpi.projects}`,
      hint: "Dari seluruh project",
    },
    { label: "Nilai paket", value: <Money value={adminKpi.packageValue} />, hint: "Total nilai paket client" },
    {
      label: "Diterima",
      value: <Money value={adminKpi.packagePaid} />,
      hint: "Termin paket terbayar",
    },
    { label: "Sisa tagihan", value: <Money value={adminKpi.packageSisa} />, hint: "Termin paket belum dibayar" },
  ];

  return (
    <AdminShell title="Laporan & Monitoring">
      {node}
      <DemoBanner />

      <PageHeader
        eyebrow="Rekap & monitoring"
        title="Laporan & monitoring"
        subtitle="Rekap seluruh project, vendor, progres, dan pembayaran. Export mengikuti filter aktif."
        actions={
          <>
            <button
              type="button"
              onClick={() => show("Export CSV hanya simulasi pada mode demo.")}
              className="btn-secondary"
            >
              <Icon name="download" className="h-3.5 w-3.5" />
              Export CSV
            </button>
            <button
              type="button"
              onClick={() => show("Export PDF hanya simulasi pada mode demo.")}
              className="btn-primary"
            >
              <Icon name="document" className="h-3.5 w-3.5" />
              Export PDF
            </button>
          </>
        }
      />

      <StatLedger items={ledger} />

      <section className="surface mt-6 p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="micro mb-2">Jenis laporan</p>
            <div className="inline-flex flex-wrap gap-1 rounded-xl bg-stone-100/70 p-1">
              {types.map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setType(t.key)}
                  className={`rounded-lg px-3 py-1.5 text-[12px] font-medium transition ${
                    type === t.key
                      ? "bg-white text-ink-900 shadow-[0_1px_2px_rgba(28,25,23,0.06)] ring-1 ring-stone-200/70"
                      : "text-stone-500 hover:text-ink-900"
                  }`}
                  aria-pressed={type === t.key}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:w-[30rem]">
            <div>
              <label htmlFor="filter-q" className="field-label">
                Cari
              </label>
              <div className="relative">
                <Icon
                  name="search"
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-500"
                />
                <input
                  id="filter-q"
                  type="search"
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Project, kode, vendor..."
                  className="field pl-9"
                />
              </div>
            </div>
            <div>
              <label htmlFor="filter-status" className="field-label">
                Status
              </label>
              <select
                id="filter-status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="field"
              >
                <option value="">Semua status</option>
                <option value="proses">Proses</option>
                <option value="selesai">Selesai</option>
                <option value="belum_mulai">Belum Mulai</option>
                <option value="lunas">Lunas</option>
                <option value="sebagian">Sebagian</option>
                <option value="jatuh_tempo">Jatuh Tempo</option>
                <option value="belum_bayar">Belum Bayar</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      <section className="surface mt-6 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 px-5 py-4 sm:px-6">
          <div>
            <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-ink-900">{activeLabel}</h2>
            <p className="mt-0.5 text-[11px] text-stone-500">{currentCount} baris sesuai filter.</p>
          </div>
          <span className="rounded-full bg-gold-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-800">
            Read-only
          </span>
        </div>

        {currentCount === 0 ? (
          <div className="p-5">
            <EmptyState
              title="Tidak ada data"
              description="Ubah filter atau tambahkan data melalui modul terkait."
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            {type === "progres" && (
              <table className="w-full min-w-[820px] text-left text-[13px]">
                <thead>
                  <tr className="border-b border-stone-100 text-[10px] uppercase tracking-[0.14em] text-stone-500">
                    {["Project / Client", "Vendor / Layanan", "Status", "Progress", "Nilai", "Dibayar", "Sisa"].map(
                      (h) => (
                        <th
                          key={h}
                          className="whitespace-nowrap px-4 py-3 font-medium first:pl-5 last:pr-5 sm:first:pl-6 sm:last:pr-6"
                        >
                          {h}
                        </th>
                      ),
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100/80">
                  {rows.map((r, i) => {
                    const parts = projectParts(r.project);
                    return (
                      <tr key={i} className="transition hover:bg-paper/60">
                        <td className="px-4 py-3.5 first:pl-5 sm:first:pl-6">
                          <p className="font-medium leading-snug text-ink-900">{parts.name}</p>
                          <p className="mt-0.5 text-[11px] text-stone-500">
                            {r.client}
                            {parts.code && (
                              <span className="ml-1.5 font-mono text-[10px] uppercase tracking-wide text-stone-500">
                                {parts.code}
                              </span>
                            )}
                          </p>
                        </td>
                        <td className="px-4 py-3.5">
                          <p className="whitespace-nowrap text-stone-700">{r.vendor}</p>
                          <p className="mt-0.5 text-[11px] text-stone-500">{r.layanan}</p>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3.5">
                          <StatusBadge status={r.status} />
                        </td>
                        <td className="num whitespace-nowrap px-4 py-3.5 text-stone-700">{r.progress}</td>
                        <td className="num whitespace-nowrap px-4 py-3.5 text-stone-700">{r.nilai}</td>
                        <td className="num whitespace-nowrap px-4 py-3.5 text-sage-700">{r.dibayar}</td>
                        <td className="num whitespace-nowrap px-4 py-3.5 text-stone-700 last:pr-5 sm:last:pr-6">
                          {r.sisa}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}

            {type === "pembayaran" && (
              <table className="w-full min-w-[820px] text-left text-[13px]">
                <thead>
                  <tr className="border-b border-stone-100 text-[10px] uppercase tracking-[0.14em] text-stone-500">
                    {["Project", "Termin", "Jatuh tempo", "Jumlah", "Dibayar", "Sisa", "Status"].map(
                      (h) => (
                        <th
                          key={h}
                          className="whitespace-nowrap px-4 py-3 font-medium first:pl-5 last:pr-5 sm:first:pl-6 sm:last:pr-6"
                        >
                          {h}
                        </th>
                      ),
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100/80">
                  {paymentRows.map((p, i) => (
                    <tr key={i} className="transition hover:bg-paper/60">
                      <td className="whitespace-nowrap px-4 py-3.5 font-medium text-ink-900 first:pl-5 sm:first:pl-6">
                        {p.project}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-stone-700">
                        Termin {p.termin}
                        <span className="ml-1 text-[11px] text-stone-500">/ {p.total_termin}</span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3.5 text-stone-700">
                        <DateText value={p.jatuh_tempo} />
                      </td>
                      <td className="num whitespace-nowrap px-4 py-3.5 text-stone-700">{p.jumlah}</td>
                      <td className="num whitespace-nowrap px-4 py-3.5 text-sage-700">{p.dibayar}</td>
                      <td className="num whitespace-nowrap px-4 py-3.5 text-stone-700">{p.sisa}</td>
                      <td className="whitespace-nowrap px-4 py-3.5 last:pr-5 sm:last:pr-6">
                        <StatusBadge status={p.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {type === "aktivitas" && (
              <ol className="divide-y divide-stone-100/80">
                {activityRows.map((a, i) => (
                  <li key={i} className="px-5 py-4 sm:px-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-gold-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-gold-700">
                        {a.jenis}
                      </span>
                      <span className="text-[11px] text-stone-500">{a.waktu}</span>
                    </div>
                    <p className="mt-1 text-[13px] font-medium text-ink-900">{a.judul}</p>
                    <p className="mt-0.5 text-[11px] text-stone-500">
                      {a.project} · {a.vendor ?? "Internal"}
                    </p>
                  </li>
                ))}
              </ol>
            )}
          </div>
        )}
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <ProgressChart
          items={projects.map((p) => ({ nama: p.nama, progress: p.progress }))}
          title="Grafik progres project"
          description="Rata-rata progres terlihat dari project terbaru."
        />
        <ActivityFeed
          items={activities}
          title="Aktivitas terbaru"
          description="Maksimal 20 aktivitas dari data transaksi."
        />
      </div>

      {adminDuePayments.length > 0 && (
        <section className="surface mt-6 overflow-hidden">
          <div className="flex items-start justify-between gap-3 border-b border-stone-100 px-5 py-4 sm:px-6">
            <div>
              <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-ink-900">Pembayaran jatuh tempo</h2>
              <p className="mt-0.5 text-[11px] text-stone-500">
                Termin dengan status jatuh tempo dan tanggal terlewat.
              </p>
            </div>
            <span className="rounded-full bg-clay-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-clay-700">
              Perlu perhatian
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-[13px]">
              <thead>
                <tr className="border-b border-stone-100 text-[10px] uppercase tracking-[0.14em] text-stone-500">
                  <th className="px-5 py-3 font-medium sm:px-6">Project</th>
                  <th className="px-5 py-3 font-medium">Termin</th>
                  <th className="px-5 py-3 font-medium">Jatuh tempo</th>
                  <th className="px-5 py-3 pr-5 text-right font-medium sm:pr-6">Sisa</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100/80">
                {adminDuePayments.map((p) => (
                  <tr key={p.id}>
                    <td className="px-5 py-3.5 sm:px-6">
                      <p className="font-medium text-ink-900">{p.project}</p>
                      <p className="text-[11px] text-stone-500">Paket pernikahan</p>
                    </td>
                    <td className="px-5 py-3.5 text-stone-600">
                      Termin {p.termin} dari {p.total_termin}
                    </td>
                    <td className="px-5 py-3.5 text-stone-600">
                      <DateText value={p.jatuh_tempo} />
                    </td>
                    <td className="num px-5 py-3.5 pr-5 text-right font-medium text-ink-900 sm:pr-6">
                      <Money value={p.sisa} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <Alert type="info" className="mt-6">
        Halaman ini bersifat read-only. Tab Progres Vendor menampilkan pembayaran internal ke vendor;
        penerimaan termin dari client ada di tab Pembayaran. Seluruh data adalah contoh dan tidak tersimpan
        pada mode demo.
      </Alert>
    </AdminShell>
  );
}
