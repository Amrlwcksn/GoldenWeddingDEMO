import { formatMoney } from "@/lib/format";
export function Money({ value }: { value: number | string }) {
  return <>{formatMoney(value)}</>;
}
