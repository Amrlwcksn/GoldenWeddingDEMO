"use client";
import { useState } from "react";
import { ClientShell } from "@/components/layout/ClientShell";
import { Alert } from "@/components/ui/Alert";
import { Icon, type IconName } from "@/components/ui/Icon";
import { PageHeader } from "@/components/ui/PageHeader";
import { DemoBanner } from "@/components/demo/DemoBanner";
import { useDemoToast } from "@/components/demo/DemoAction";

const details: { icon: IconName; label: string; value: string }[] = [
  { icon: "user", label: "Nama lengkap", value: "Adyatma Pratama" },
  { icon: "heart", label: "Nama pasangan", value: "Anindya Kirana" },
  { icon: "mail", label: "Email", value: "adyatma.demo@local.test" },
  { icon: "phone", label: "Telepon", value: "0812-0000-0001" },
  { icon: "building", label: "Kota", value: "Jakarta" },
  { icon: "map-pin", label: "Alamat", value: "Jl. Contoh No. 10, Jakarta Selatan" },
];

export default function ClientProfilePage() {
  const { show, node } = useDemoToast();
  const [showPass, setShowPass] = useState(false);

  return (
    <ClientShell>
      {node}
      <DemoBanner />
      <PageHeader eyebrow="Akun" title="Profil Saya" subtitle="Data akun dan informasi kontak client." />

      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <section className="surface p-6 sm:p-7">
          <div className="flex items-center gap-4 border-b border-stone-100 pb-6">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-ink-900 font-serif text-lg text-gold-100">
              AP
            </span>
            <div className="min-w-0">
              <h2 className="font-serif text-xl leading-tight text-ink-900">Adyatma Pratama</h2>
              <p className="mt-1 text-[11px] text-stone-500">Client · Golden Wedding</p>
            </div>
            <span className="ml-auto rounded-full bg-sage-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-sage-700">
              Aktif
            </span>
          </div>

          <h3 className="mt-6 text-[13px] font-semibold text-ink-900">Data client</h3>
          <dl className="mt-5 grid gap-x-6 gap-y-5 sm:grid-cols-2">
            {details.map((item) => (
              <div key={item.label} className="flex gap-3">
                <Icon name={item.icon} className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                <div className="min-w-0">
                  <dt className="text-[10px] font-medium uppercase tracking-[0.14em] text-stone-500">{item.label}</dt>
                  <dd className="mt-1 text-[13px] leading-snug text-ink-900">{item.value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </section>

        <div className="space-y-6">
          <section className="surface p-6">
            <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-ink-900">Ganti password</h2>
            <p className="mt-1 text-[11px] text-stone-500">Form ini hanya tampilan demo.</p>
            <form
              className="mt-4 space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                show("Password tidak diubah pada mode demo.");
              }}
            >
              <div>
                <label htmlFor="new-password" className="field-label">
                  Password baru
                </label>
                <input
                  id="new-password"
                  type={showPass ? "text" : "password"}
                  defaultValue="password"
                  autoComplete="new-password"
                  className="field"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-gold-700 transition hover:text-gold-900"
                >
                  <Icon name={showPass ? "eye-off" : "eye"} className="h-3.5 w-3.5" />
                  {showPass ? "Sembunyikan" : "Tampilkan"}
                </button>
              </div>
              <button type="submit" className="btn-primary w-full">
                Simpan (Demo)
              </button>
            </form>
          </section>

          <Alert type="info">
            Data profil dikelola oleh Admin WO. Perubahan tidak disimpan pada mode demo.
          </Alert>
        </div>
      </div>
    </ClientShell>
  );
}
