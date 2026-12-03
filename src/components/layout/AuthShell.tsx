import { Brand } from "@/components/ui/Brand";
import { Icon } from "@/components/ui/Icon";

export function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-full bg-paper">
      <aside className="relative hidden w-[48%] flex-col justify-between overflow-hidden bg-ink-900 p-12 text-stone-300 lg:flex">
        <div className="pointer-events-none absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-gold-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-24 h-[26rem] w-[26rem] rounded-full bg-gold-400/[0.07] blur-3xl" />
        <div
          className="pointer-events-none absolute left-1/2 top-24 h-[34rem] w-[34rem] -translate-x-1/2 rounded-t-full border border-white/[0.06]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute left-1/2 top-36 h-[30rem] w-[30rem] -translate-x-1/2 rounded-t-full border border-white/[0.04]"
          aria-hidden
        />

        <div className="relative">
          <Brand light />
        </div>

        <div className="relative max-w-md">
          <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-300">
            <span className="h-px w-6 bg-gold-400/60" />
            Transparansi tiga pihak
          </p>
          <h1 className="mt-6 font-serif text-[2.75rem] leading-[1.06] tracking-[-0.02em] text-white">
            Hari besar dimulai dari rencana yang tenang.
          </h1>
          <p className="mt-5 max-w-sm text-[13px] leading-7 text-stone-400">
            Pantau progres vendor, dokumen kontrak, dan status pembayaran dalam satu portal yang rapi —
            tanpa perlu bertanya lewat chat.
          </p>
          <div className="mt-9 flex items-center gap-6 text-[11px] text-stone-400">
            <span className="flex items-center gap-2">
              <Icon name="shield" className="h-3.5 w-3.5 text-gold-400/80" />
              Data terproteksi
            </span>
            <span className="flex items-center gap-2">
              <Icon name="heart" className="h-3.5 w-3.5 text-gold-400/80" />
              Dirancang untuk client
            </span>
          </div>
        </div>

        <div className="relative flex items-center gap-3 text-[11px] text-stone-400">
          <span>&copy; 2026 Golden Wedding</span>
          <span className="h-1 w-1 rounded-full bg-stone-700" />
          <span>Portal internal &amp; client</span>
        </div>
      </aside>

      <main className="flex w-full flex-col justify-center px-6 py-12 sm:px-10 lg:w-[52%]">
        <div className="mx-auto w-full max-w-md">
          <div className="mb-10 flex items-center justify-between lg:hidden">
            <Brand />
            <span className="text-[10px] uppercase tracking-[0.18em] text-stone-500">Demo EXPO</span>
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}
