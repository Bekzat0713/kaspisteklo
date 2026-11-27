import { useId, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = {
  label: string;
  error?: string;
  required?: boolean;
  hint?: ReactNode;
  className?: string;
  children: (props: { id: string; "aria-invalid": boolean; "aria-describedby"?: string; className: string }) => ReactNode;
};

export const fieldClass =
  "peer block w-full appearance-none rounded-none border-0 border-b bg-transparent px-0 pt-2 pb-3 text-[17px] text-ink placeholder:text-muted/60 transition-colors duration-500 focus:outline-none";

/** Underlined minimal field with label, hint and accessible error message. */
export function FormField({ label, error, required, hint, className, children }: Props) {
  const id = useId();
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy = [error ? errorId : null, hint ? hintId : null].filter(Boolean).join(" ") || undefined;

  return (
    <div className={cn("group relative", className)}>
      <label htmlFor={id} className="text-eyebrow font-medium text-muted uppercase">
        {label}
        {required && (
          <span aria-hidden className="ml-1 text-navy">
            *
          </span>
        )}
      </label>
      {children({
        id,
        "aria-invalid": !!error,
        "aria-describedby": describedBy,
        className: cn(fieldClass, error ? "border-danger" : "border-line hover:border-ink/40 focus:border-ink"),
      })}
      <div className="mt-2 flex min-h-5 justify-between gap-4 text-[13px]">
        {error ? (
          <p id={errorId} role="alert" className="text-danger">
            {error}
          </p>
        ) : (
          <span />
        )}
        {hint && (
          <span id={hintId} className="text-muted">
            {hint}
          </span>
        )}
      </div>
    </div>
  );
}
