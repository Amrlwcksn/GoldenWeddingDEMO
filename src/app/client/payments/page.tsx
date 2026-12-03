import Link from "next/link";
import { ClientShell } from "@/components/layout/ClientShell";
import { Alert } from "@/components/ui/Alert";
import { DateText } from "@/components/ui/DateText";
import { Icon } from "@/components/ui/Icon";
import { Money } from "@/components/ui/Money";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { DemoBanner } from "@/components/demo/DemoBanner";
import { DemoButton } from "@/components/demo/DemoAction";
import { clientAssignments, clientPayments, clientProjects } from "@/data/mock";

export default function ClientPaymentsPage() {
  const project = clientProjects[0];
  const total = clientPayments.reduce((sum, p) => sum + p.jumlah, 0);
  const paid = clientPayments.reduce((sum, p) => sum + p.dibayar, 0);
  const paidPercent = Math.round((paid / total) * 100);

  return (
    <ClientShell>
      <DemoBanner />
      <PageHeader
        eyebrow="Keuangan project"
        title="Pembayaran"
        subtitle="Pantau termin paket pernikahan Anda. Pembayaran vendor diatur Admin WO secara internal."
        actions={
          <Link href={`/client/projects/${project.id}`} className="btn-secondary">
            Lihat project
            <Icon name="arrow-right" className="h-3.5 w-3.5" />
          </Link>
        }
      />

      <section className="surface overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 px-5 py-4 sm:px-6">
          <div>
            <p className="micro">{project.kode}</p>
            <h2 className="mt-1 font-serif text-lg text-ink-900">{project.nama}</h2>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full bg-sage-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-sage-700">
            <span className="h-1.5 w-1.5 rounded-full bg-sage-600" />
            Paket pernikahan
          </span>
        </div>

        <div className="grid gap-6 p-5 sm:grid-cols-3 sm:p-6">
          <div>
            <p className="eyebrow">Nilai paket</p>
            <p className="num mt-2 text-xl font-semibold tracking-[-0.01em] text-ink-900">
              <Money value={total} />
            </p>
            <p className="mt-1 text-[11px] text-stone-500">{clientPayments.length} termin pembayaran</p>
          </div>
          <div className="sm:border-l sm:border-stone-100 sm:pl-6">
            <p className="eyebrow">Total dibayar</p>
            <p className="num mt-2 text-xl font-semibold tracking-[-0.01em] text-sage-700">
              <Money value={paid} />
            </p>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-stone-100">
              <div className="h-full rounded-full bg-sage-600" style={{ width: `${paidPercent}%` }} />
            </div>
            <p className="mt-1.5 text-[11px] text-stone-500">{paidPercent}% dari nilai paket</p>
          </div>
          <div className="sm:border-l sm:border-stone-100 sm:pl-6">
            <p className="eyebrow">Sisa</p>
            <p className="num mt-2 text-xl font-semibold tracking-[-0.01em] text-ink-900">
              <Money value={total - paid} />
            </p>
            <p className="mt-1 text-[11px] text-stone-500">Termin berikutnya menunggu pembayaran</p>
          </div>
        </div>
      </section>

      <section className="surface mt-6 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 px-5 py-4 sm:px-6">
          <div>
            <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-ink-900">Termin pembayaran paket</h2>
            <p className="mt-0.5 text-[11px] text-stone-500">Status dihitung otomatis oleh sistem.</p>
          </div>
          <span className="rounded-full bg-gold-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold-800">
            {clientPayments.length} termin
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-[13px]">
            <thead>
              <tr className="border-b border-stone-100 text-[10px] uppercase tracking-[0.14em] text-stone-500">
                <th className="px-5 py-3 font-medium sm:px-6">Termin</th>
                <th className="px-4 py-3 font-medium">Jatuh tempo</th>
                <th className="px-4 py-3 text-right font-medium">Jumlah</th>
                <th className="px-4 py-3 text-right font-medium">Dibayar</th>
                <th className="px-4 py-3 text-right font-medium">Sisa</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="py-3 pl-4 pr-5 font-medium sm:pr-6">Bukti</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100/80">
              {clientPayments.map((p) => (
                <tr key={p.id} className="align-top transition hover:bg-paper/60">
                  <td className="px-5 py-4 sm:px-6">
                    <p className="font-medium text-ink-900">Termin {p.termin}</p>
                    {p.keterangan && <p className="mt-0.5 text-[11px] text-stone-500">{p.keterangan}</p>}
                  </td>
                  <td className="px-4 py-4 text-xs text-stone-600">
                    <DateText value={p.jatuh_tempo} />
                    {p.tanggal_bayar && (
                      <p className="mt-0.5 text-[11px] text-stone-500">
                        Bayar <DateText value={p.tanggal_bayar} />
                      </p>
                    )}
                  </td>
                  <td className="num px-4 py-4 text-right text-stone-700">
                    <Money value={p.jumlah} />
                  </td>
                  <td className="num px-4 py-4 text-right text-sage-700">
                    <Money value={p.dibayar} />
                  </td>
                  <td className="num px-4 py-4 text-right font-medium text-ink-900">
                    <Money value={p.sisa} />
                  </td>
                  <td className="px-4 py-4">
                    <StatusBadge status={p.status} />
                  </td>
                  <td className="py-4 pl-4 pr-5 sm:pr-6">
                    {p.tanggal_bayar ? (
                      <DemoButton
                        message="Unduh bukti hanya simulasi pada mode demo."
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-gold-700 transition hover:text-gold-900"
                      >
                        <Icon name="download" className="h-3.5 w-3.5" />
                        Unduh bukti
                      </DemoButton>
                    ) : (
                      <span className="text-stone-300">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="surface mt-6 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 px-5 py-4 sm:px-6">
          <div>
            <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-ink-900">Progres vendor</h2>
            <p className="mt-0.5 text-[11px] text-stone-500">Pengerjaan vendor yang terlibat di acara Anda.</p>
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
                <th className="px-5 py-3 pr-5 font-medium sm:pr-6">Target selesai</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100/80">
              {clientAssignments.map((a) => (
                <tr key={a.id} className="align-top transition hover:bg-paper/60">
                  <td className="px-5 py-4 sm:px-6">
                    <p className="font-medium text-ink-900">{a.vendor}</p>
                    <p className="text-[11px] text-stone-500">{a.layanan}</p>
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge status={a.status} />
                  </td>
                  <td className="px-5 py-4">
                    <ProgressBar value={a.progress} label="Terlihat" size="sm" showLabel={false} />
                    <p className="num mt-1.5 text-[11px] font-semibold text-gold-800">{a.progress}%</p>
                  </td>
                  <td className="px-5 py-4 pr-5 text-[12px] text-stone-600 sm:pr-6">
                    <DateText value={a.selesai} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Alert type="info" className="mt-6">
        Halaman ini bersifat read-only. Pembayaran dilakukan ke WO sesuai termin paket; Admin WO mengatur
        pembayaran vendor secara internal.
      </Alert>
      <p className="mt-3 text-[11px] text-stone-500">
        Mode demo: tombol unduh bukti pembayaran belum diaktifkan.
      </p>
    </ClientShell>
  );
}
