import Link from "next/link";
import { Brand } from "@/components/ui/Brand";

export default function RootPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-paper px-6">
      <div className="flex flex-col items-center gap-7 text-center">
        <Brand />
        <div>
          <h1 className="display text-[1.6rem] leading-tight sm:text-[1.9rem]">
            Mengalihkan ke portal login…
          </h1>
          <p className="mt-2 text-[12px] text-stone-500">Demo UI Golden Wedding Tracker</p>
        </div>
        <Link href="/login" className="btn-primary px-5 py-2.5 text-[13px]">
          Buka portal login
        </Link>
      </div>
      <script dangerouslySetInnerHTML={{ __html: 'window.location.replace("/login/")' }} />
    </main>
  );
}
