"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AuthShell } from "@/components/layout/AuthShell";
import { useDemoToast } from "@/components/demo/DemoAction";
import { Icon } from "@/components/ui/Icon";

export default function LoginPage() {
  const router = useRouter();
  const [show, setShow] = useState(false);
  const [role, setRole] = useState<"admin" | "client">("client");
  const { show: showDemo, node } = useDemoToast();

  return (
    <AuthShell>
      {node}
      <div>
        <p className="eyebrow">Selamat datang</p>
        <h2 className="display mt-3 text-[2rem] leading-tight">Masuk ke portal</h2>
        <p className="mt-2.5 text-sm leading-relaxed text-stone-500">
          Gunakan email atau username yang diberikan Admin WO untuk mengakses dashboard.
        </p>
      </div>

      <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-gold-200/70 bg-gold-50/60 px-4 py-3 text-[11px] leading-relaxed text-gold-900">
        <Icon name="sparkle" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-600" />
        <span>
          <strong className="font-semibold">Mode demo EXPO.</strong> Login tidak memverifikasi akun. Pilih peran lalu klik Masuk.
        </span>
      </div>

      <form
        className="mt-6 space-y-5"
        onSubmit={(e) => {
          e.preventDefault();
          showDemo("Login demo: akun tidak diverifikasi dan tidak ada sesi tersimpan.");
          window.setTimeout(() => router.push(role === "admin" ? "/admin/dashboard" : "/client/dashboard"), 450);
        }}
      >
        <div>
          <p className="field-label">Masuk sebagai</p>
          <div className="grid grid-cols-2 gap-1 rounded-xl bg-stone-100/70 p-1">
            {(["client", "admin"] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRole(r)}
                className={`rounded-lg px-3 py-2 text-[13px] font-medium transition ${
                  role === r
                    ? "bg-white text-ink-900 shadow-[0_1px_2px_rgba(28,25,23,0.06)] ring-1 ring-stone-200/70"
                    : "text-stone-500 hover:text-ink-900"
                }`}
                aria-pressed={role === r}
              >
                {r === "client" ? "Client Demo" : "Admin Demo"}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="login" className="field-label">
            Email atau username
          </label>
          <input
            id="login"
            key={role}
            name="login"
            type="text"
            autoComplete="username"
            defaultValue={role === "admin" ? "admin@goldenwedding.id" : "adyatma.demo@local.test"}
            className="field"
          />
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label htmlFor="password" className="field-label mb-0">
              Password
            </label>
            <button
              type="button"
              onClick={() => setShow((v) => !v)}
              className="inline-flex items-center gap-1 text-[11px] font-medium text-gold-700 transition hover:text-gold-900"
            >
              <Icon name={show ? "eye-off" : "eye"} className="h-3.5 w-3.5" />
              {show ? "Sembunyikan" : "Tampilkan"}
            </button>
          </div>
          <input
            id="password"
            name="password"
            type={show ? "text" : "password"}
            autoComplete="current-password"
            defaultValue="password"
            className="field mt-1.5"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-stone-500">
          <span>Sesi berakhir otomatis setelah 60 menit.</span>
          <span className="font-medium text-stone-600">5 percobaan / 15 menit</span>
        </div>

        <button type="submit" className="btn-primary w-full py-3">
          Masuk
          <Icon name="arrow-right" className="h-4 w-4" />
        </button>
      </form>

      <div className="mt-8 rounded-xl border border-stone-200/70 bg-white/60 p-4">
        <p className="micro text-stone-500">Akun demo lokal</p>
        <dl className="mt-2.5 space-y-1.5 text-[11px]">
          <div className="flex items-baseline justify-between gap-3">
            <dt className="text-stone-500">Admin</dt>
            <dd className="truncate font-mono text-ink-900">admin@goldenwedding.id</dd>
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <dt className="text-stone-500">Client</dt>
            <dd className="truncate font-mono text-ink-900">adyatma.demo@local.test</dd>
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <dt className="text-stone-500">Password</dt>
            <dd className="font-mono text-ink-900">password</dd>
          </div>
        </dl>
      </div>
    </AuthShell>
  );
}
