import { cn } from "@/lib/utils";

type MonoLabelProps = {
  children: React.ReactNode;
  /** Amber = warm cream on dark, signal = coral-deep on light, steel = muted. */
  tone?: "amber" | "signal" | "steel";
  className?: string;
};

/** Small tracked Geist label. Mono is reserved for record numbers. */
export function MonoLabel({ children, tone = "amber", className }: MonoLabelProps) {
  const toneClass =
    tone === "amber" ? "text-amber" : tone === "signal" ? "text-signal-ink" : "text-steel";

  return <span className={cn("label", toneClass, className)}>{children}</span>;
}
