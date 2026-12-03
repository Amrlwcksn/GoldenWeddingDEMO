"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Brand } from "@/components/ui/Brand";
import { Icon, type IconName } from "@/components/ui/Icon";

const nav: { href: string; label: string; icon: IconName }[] = [
  { href: "/admin/dashboard", label: "Dashboard", icon: "grid" },
  { href: "/admin/reports", label: "Laporan", icon: "chart" },
];

const modules: { label: string; icon: IconName }[] = [
  { label: "Client", icon: "users" },
  { label: "Project", icon: "building" },
  { label: "Vendor", icon: "tag" },
];

export function AdminShell({ children, title = "Dashboard" }: { children: React.ReactNode; title?: string }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-full lg:pl-64">
      {sidebarOpen && (
        <div className="fixed inset-0 z-30 bg-ink-950/50 backdrop-blur-[2px] lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 transform flex-col border-r border-white/5 bg-ink-900 text-stone-300 transition-transform duration-200 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-[4.5rem] items-center gap-3 border-b border-white/[0.06] px-5">
          <Link href="/admin/dashboard" aria-label="Golden Wedding Tracker">
            <Brand light compact />
          </Link>
          <div className="leading-tight">
            <p className="font-serif text-[15px] text-white">Golden Wedding</p>
            <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.22em] text-gold-300/80">Admin WO</p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-5">
          <p className="px-3 pb-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-stone-400">Menu</p>
          <div className="space-y-0.5">
            {nav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium transition ${
                    active ? "bg-white/[0.07] text-white" : "text-stone-400 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  {active && <span className="absolute left-0 top-2 h-[calc(100%-1rem)] w-0.5 rounded-full bg-gold-400" />}
                  <Icon name={item.icon} className="h-4 w-4 opacity-80" />
                  {item.label}
                </Link>
              );
            })}
          </div>

          <p className="px-3 pb-2 pt-6 text-[9px] font-semibold uppercase tracking-[0.2em] text-stone-400">Modul</p>
          <div className="space-y-0.5">
            {modules.map((m) => (
              <span
                key={m.label}
                title="Tampilan demo"
                className="flex cursor-default items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] text-stone-400"
              >
                <Icon name={m.icon} className="h-4 w-4 opacity-50" />
                <span className="flex-1">{m.label}</span>
                <span className="rounded-md bg-white/[0.05] px-1.5 py-0.5 text-[9px] font-medium uppercase tracking-[0.12em] text-stone-500">
                  Demo
                </span>
              </span>
            ))}
          </div>
        </nav>

        <div className="border-t border-white/[0.06] p-4">
          <div className="flex items-center gap-3 rounded-xl bg-white/[0.04] px-3 py-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold-500/15 text-[10px] font-semibold uppercase text-gold-200">
              AD
            </div>
            <div className="min-w-0 flex-1 leading-tight">
              <p className="truncate text-[13px] font-medium text-white">Admin WO</p>
              <p className="truncate text-[9.5px] tracking-tight text-stone-400" title="admin@goldenwedding.id">
                admin@goldenwedding.id
              </p>
            </div>
            <Link href="/login" className="rounded-lg p-1.5 text-stone-400 transition hover:bg-white/[0.06] hover:text-white" aria-label="Keluar">
              <Icon name="logout" className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </aside>

      <div className="flex min-h-screen flex-col">
        <header className="sticky top-0 z-20 flex h-[4.5rem] items-center gap-3 border-b border-stone-200/70 bg-paper/85 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="-ml-1 rounded-lg p-1.5 text-stone-500 transition hover:bg-stone-100 lg:hidden"
            aria-label="Buka menu"
          >
            <Icon name="menu" className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-2 text-xs text-stone-500">
            <span className="hidden sm:inline">Admin</span>
            <Icon name="chevron-right" className="hidden h-3 w-3 sm:inline" />
            <span className="font-medium text-ink-900">{title}</span>
          </div>
          <div className="ml-auto flex items-center gap-3">
            <span className="hidden text-[11px] text-stone-500 md:inline">Rabu, 2 Desember 2026</span>
            <span className="hidden h-4 w-px bg-stone-200 md:inline" />
            <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-stone-500">
              <span className="h-1.5 w-1.5 rounded-full bg-sage-600" />
              Sistem aktif
            </span>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:px-8">{children}</main>

        <footer className="mx-auto w-full max-w-6xl border-t border-stone-200/70 px-4 py-4 text-[11px] text-stone-500 sm:px-6 lg:px-8">
          &copy; 2026 Golden Wedding — Demo EXPO (data tidak disimpan).
        </footer>
      </div>
    </div>
  );
}
