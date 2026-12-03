import Link from "next/link";
import { ClientShell } from "@/components/layout/ClientShell";
import { ActivityFeed } from "@/components/ui/ActivityFeed";
import { DateText } from "@/components/ui/DateText";
import { Icon } from "@/components/ui/Icon";
import { Money } from "@/components/ui/Money";
import { ProgressChart } from "@/components/ui/ProgressChart";
import { StatLedger } from "@/components/ui/StatLedger";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { DemoBanner } from "@/components/demo/DemoBanner";
import { activities, clientAssignments, clientKpi, clientPayments, clientProjects, clientDuePayments } from "@/data/mock";

const DEMO_NOW = Date.parse("2026-12-02T00:00:00+07:00");

export default function ClientDashboard() {
  const project = clientProjects[0];
  const nextPayment = clientDuePayments[0];
  const total = clientPayments.reduce((sum, p) => sum + p.jumlah, 0);
  const paid = clientPayments.reduce((sum, p) => sum + p.dibayar, 0);
  const paidPercent = Math.round((paid / total) * 100);
  const daysToEvent = Math.max(
    0,
    Math.round((Date.parse(`${project.tanggal_acara}T00:00:00+07:00`) - DEMO_NOW) / 86_400_000),
  );

  const ledger = [
    {
      label: "Project",
      value: String(clientKpi.total_project),
      hint: `${clientKpi.berjalan} berjalan · ${clientKpi.selesai} selesai`,
    },
    {
      label: "Progres rata-rata",
      value: `${clientKpi.rata_progress.toLocaleString("id-ID", { minimumFractionDigits: 1 })}%`,
      hint: "Dari update yang terlihat",
    },
    {
      label: "Vendor terlambat",
      value: String(clientKpi.terlambat),
      hint: "Melewati target selesai",
    },
    {
      label: "Sisa pembayaran",
      value: <Money value={clientKpi.sisa} />,
      hint: `${clientKpi.jumlah_termin} termin paket`,
    },
  ];

  return (
    <ClientShell>
      <DemoBanner />

      <header className="mb-8">
        <p className="eyebrow">Rabu, 2 Desember 2026</p>
        <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="display text-[2.05rem] leading-[1.08] sm:text-[2.65rem]">Selamat datang, Adyatma.</h1>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-stone-500">
              Semua yang perlu Anda ketahui tentang acara — progres, pembayaran, dan kabar terbaru — dalam
              satu halaman yang tenang.
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-stone-200/80 bg-white/60 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-stone-500">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
            Data contoh
          </span>
        </div>
      </header>

      <div className="grid gap-4 lg:grid-cols-[1.55fr_1fr]">
        <section className="surface-ink p-6 sm:p-8">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gold-500/[0.12] blur-3xl" />
          <div className="relative flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-300">Acara berikutnya</p>
              <h2 className="mt-3 font-serif text-[1.9rem] leading-tight text-white sm:text-[2.35rem]">
                Pernikahan Adyatma &amp; Anindya
              </h2>
            </div>
            <span className="rounded-full border border-white/10 px-3 py-1 font-mono text-[10px] text-stone-400">
              {project.kode}
            </span>
          </div>

          <div className="relative mt-7 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
            <div>
              <p className="micro text-stone-400">Tanggal acara</p>
              <p className="mt-1 font-serif text-[1.7rem] text-gold-100">20 Desember 2026</p>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 pb-1 text-[13px] text-stone-300">
              <span className="flex items-center gap-2">
                <Icon name="clock" className="h-4 w-4 text-gold-400/80" />
                {daysToEvent} hari lagi
              </span>
              <span className="flex items-center gap-2">
                <Icon name="map-pin" className="h-4 w-4 text-gold-400/80" />
                {project.lokasi}
              </span>
            </div>
          </div>

          <div className="relative mt-8">
            <div className="flex items-baseline justify-between text-xs text-stone-400">
              <span>Kesiapan acara</span>
              <span className="num font-semibold text-gold-100">
                {project.progress.toLocaleString("id-ID", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%
              </span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-gold-400 to-gold-200"
                style={{ width: `${project.progress}%` }}
              />
            </div>
          </div>

          <div className="relative mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
            <div className="flex items-center gap-6 text-[10px] uppercase tracking-[0.14em] text-stone-400">
              <span>
                <strong className="num mr-1.5 text-sm font-semibold text-white">{project.vendors}</strong>vendor
              </span>
              <span>
                <strong className="num mr-1.5 text-sm font-semibold text-white">300</strong>tamu
              </span>
            </div>
            <Link
              href={`/client/projects/${project.id}`}
              className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-gold-200 transition hover:text-white"
            >
              Lihat detail acara
              <Icon name="arrow-right" className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>

        <aside className="surface flex flex-col p-6 sm:p-7">
          <div className="flex items-start justify-between gap-3">
            <p className="eyebrow">Pembayaran berikutnya</p>
            <StatusBadge status={nextPayment.status} />
          </div>
          <p className="num mt-5 text-[2rem] font-semibold tracking-[-0.02em] text-ink-900">
            <Money value={nextPayment.sisa} />
          </p>
          <p className="mt-1 text-[12px] text-stone-500">
            Termin {nextPayment.termin} dari {nextPayment.total_termin} · Paket pernikahan
          </p>
          <div className="mt-5 flex items-center gap-2 rounded-lg bg-clay-50 px-3 py-2 text-[11px] font-medium text-clay-700">
            <Icon name="clock" className="h-3.5 w-3.5" />
            Jatuh tempo <DateText value={nextPayment.jatuh_tempo} />
          </div>

          <div className="mt-auto pt-7">
            <div className="flex items-baseline justify-between text-[11px] text-stone-500">
              <span>Sudah dibayar</span>
              <span className="num font-semibold text-ink-900">{paidPercent}%</span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-stone-100">
              <div className="h-full rounded-full bg-sage-600" style={{ width: `${paidPercent}%` }} />
            </div>
            <Link
              href="/client/payments"
              className="mt-5 inline-flex items-center gap-1.5 text-[12px] font-semibold text-gold-700 transition hover:text-gold-900"
            >
              Lihat semua pembayaran
              <Icon name="arrow-right" className="h-3.5 w-3.5" />
            </Link>
          </div>
        </aside>
      </div>

      <StatLedger className="mt-4" items={ledger} />

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <ProgressChart
          items={clientAssignments.map((a) => ({ nama: a.layanan, progress: a.progress }))}
          title="Progres vendor"
          description="Rata-rata progres dari update yang terlihat oleh Anda."
        />
        <ActivityFeed
          items={activities}
          title="Kabar terbaru"
          description="Aktivitas terkini dari project Anda."
        />
      </div>
    </ClientShell>
  );
}
