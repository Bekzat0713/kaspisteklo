/** Render confirmed information only; omit empty values. */
export function Fact({ value, className }: {
  value: string | null;
  hint: string;
  className?: string;
  tone?: "dark" | "light";
}) {
  return value ? <span className={className}>{value}</span> : null;
}
