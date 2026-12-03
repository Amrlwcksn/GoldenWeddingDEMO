"use client";
import { useEffect, useState } from "react";
import { DEMO_MODE_MESSAGE } from "@/lib/demo";

export function useDemoToast() {
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!msg) return;
    const t = setTimeout(() => setMsg(null), 2600);
    return () => clearTimeout(t);
  }, [msg]);

  const show = (m = DEMO_MODE_MESSAGE) => setMsg(m);

  const node = msg ? (
    <div
      role="status"
      className="animate-rise fixed bottom-5 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 items-start gap-3 rounded-2xl border border-white/10 bg-ink-900 px-4 py-3.5 text-[13px] leading-relaxed text-stone-100 shadow-[0_24px_60px_-24px_rgba(18,16,15,0.7)]"
    >
      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" />
      <span>{msg}</span>
    </div>
  ) : null;

  return { show, node };
}

export function DemoButton({ children, className = "", message }: { children: React.ReactNode; className?: string; message?: string }) {
  const { show, node } = useDemoToast();
  return (
    <>
      {node}
      <button type="button" onClick={() => show(message)} className={className}>
        {children}
      </button>
    </>
  );
}
