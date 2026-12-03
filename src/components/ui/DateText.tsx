import { formatDate } from "@/lib/format";
export function DateText({ value }: { value?: string | null }) {
  return <>{formatDate(value)}</>;
}
