"use client";
import { useState } from "react";

export function DemoBanner() {
  const [show, setShow] = useState(true);
  if (!show) return null;
  return (
    <div className="mb-6 flex items-center justify-between gap-3 border-b border-stone-200/70 pb-3 text-[11px] text-stone-500">
      <p className="flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
        <span>
          <span className="font-semibold text-stone-700">Mode demo</span>
          <span className="mx-1 text-stone-300">·</span>
          data contoh, tidak ada yang disimpan
        </span>
      </p>
      <button
        type="button"
        onClick={() => setShow(false)}
        className="rounded-full p-1 text-stone-500 transition hover:bg-stone-100 hover:text-stone-600"
        aria-label="Tutup pemberitahuan demo"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" className="h-3.5 w-3.5" aria-hidden="true">
          <path d="M6 18 18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}
