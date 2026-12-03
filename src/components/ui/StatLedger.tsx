import type { ReactNode } from "react";

export type LedgerItem = {
  label: string;
  value: ReactNode;
  hint?: ReactNode;
};

export function StatLedger({ items, className = "" }: { items: LedgerItem[]; className?: string }) {
  return (
    <section className={`surface overflow-hidden ${className}`}>
      <div className="grid grid-cols-2 gap-px bg-stone-100 sm:grid-cols-4">
        {items.map((item) => (
          <div key={item.label} className="bg-white p-5 sm:p-6">
            <p className="eyebrow">{item.label}</p>
            <p className="num mt-3 text-xl font-semibold tracking-[-0.01em] text-ink-900 sm:text-2xl">
              {item.value}
            </p>
            {item.hint && <p className="mt-1 text-[11px] leading-relaxed text-stone-500">{item.hint}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}
