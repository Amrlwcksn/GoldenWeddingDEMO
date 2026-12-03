"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Brand } from "@/components/ui/Brand";
import { Icon } from "@/components/ui/Icon";

const nav = [
  { href: "/client/dashboard", label: "Dashboard" },
  { href: "/client/payments", label: "Pembayaran" },
  { href: "/client/reports", label: "Laporan" },
  { href: "/client/profile", label: "Profil" },
];

export function ClientShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <div className="min-h-full">
      <div className="h-px bg-gradient-to-r from-transparent via-gold-400/50 to-transparent" />
      <header className="sticky top-0 z-30 border-b border-stone-200/70 bg-paper/85 backdrop-blur-md">
        <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center gap-6 px-4 sm:px-6 lg:px-8">
          <Link href="/client/dashboard" aria-label="Golden Wedding Tracker">
            <Brand />
          </Link>

          <nav className="ml-2 hidden items-center gap-1 md:flex">
            {nav.map((item) => {
              const active = pathname === item.href || (item.href !== "/client/dashboard" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-3.5 py-2 text-[13px] font-medium transition ${
                    active
                      ? "bg-white text-ink-900 shadow-[0_1px_2px_rgba(28,25,23,0.06)] ring-1 ring-stone-200/70"
                      : "text-stone-500 hover:text-ink-900"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-4">
            <span className="hidden items-center gap-1.5 rounded-full border border-stone-200/80 bg-white/60 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-stone-500 sm:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
              Demo
            </span>
            <div className="hidden text-right sm:block">
              <p className="text-[13px] font-medium text-ink-900">Adyatma Pratama</p>
              <p className="text-[10px] uppercase tracking-[0.14em] text-stone-500">Client</p>
            </div>
            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen((v) => !v)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-ink-900 text-[10px] font-semibold uppercase tracking-wide text-gold-100 transition hover:bg-ink-800"
                aria-label="Menu akun"
                aria-expanded={profileOpen}
              >
                AP
              </button>
              {profileOpen && (
                <>
                  <button
                    type="button"
                    aria-label="Tutup menu akun"
                    className="fixed inset-0 z-10 cursor-default"
                    onClick={() => setProfileOpen(false)}
                  />
                  <div
                    className="absolute right-0 z-20 mt-2 w-60 overflow-hidden rounded-2xl border border-stone-200/80 bg-white py-1 shadow-[0_24px_50px_-28px_rgba(28,25,23,0.45)]"
                    onMouseLeave={() => setProfileOpen(false)}
                  >
                    <div className="border-b border-stone-100 px-4 py-3">
                      <p className="text-sm font-medium text-ink-900">Adyatma Pratama</p>
                      <p className="truncate text-xs text-stone-500">adyatma.demo@local.test</p>
                    </div>
                    <Link href="/client/profile" className="flex items-center gap-2 px-4 py-2.5 text-sm text-stone-600 transition hover:bg-stone-50 hover:text-ink-900">
                      <Icon name="user" className="h-4 w-4 text-stone-500" />
                      Profil saya
                    </Link>
                    <Link href="/login" className="flex items-center gap-2 px-4 py-2.5 text-sm text-stone-600 transition hover:bg-stone-50 hover:text-rose-600">
                      <Icon name="logout" className="h-4 w-4 text-stone-500" />
                      Keluar
                    </Link>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="border-t border-stone-200/60 px-4 py-2 md:hidden">
          <nav className="flex gap-1 overflow-x-auto">
            {nav.map((item) => {
              const active = pathname === item.href || (item.href !== "/client/dashboard" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium ${
                    active ? "bg-white text-ink-900 ring-1 ring-stone-200/70" : "text-stone-500"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">{children}</main>

      <footer className="mx-auto max-w-6xl px-4 pb-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-1.5 border-t border-stone-200/70 pt-5 text-[11px] text-stone-500 sm:flex-row sm:items-center sm:justify-between">
          <span>&copy; 2026 Golden Wedding</span>
          <span className="flex items-center gap-2">
            <span className="h-1 w-1 rounded-full bg-stone-300" />
            Progres bersifat informatif
            <span className="h-1 w-1 rounded-full bg-stone-300" />
            Demo EXPO
          </span>
        </div>
      </footer>
    </div>
  );
}
