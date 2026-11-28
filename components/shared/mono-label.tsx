import { cn } from "@/lib/utils";

type MonoLabelProps = {
  children: React.ReactNode;
  /** Amber (default) for dark surfaces, signal red for light surfaces. */
  tone?: "amber" | "signal" | "steel";
  className?: string;
};

/** Small uppercase mono data label: "USDOT 3530636", "01", "Verify us". */
export function MonoLabel({ children, tone = "amber", className }: MonoLabelProps) {
  const toneClass =
    tone === "amber" ? "text-amber" : tone === "signal" ? "text-signal" : "text-steel";

  return (
    <span className={cn("label", toneClass, className)}>{children}</span>
  );
}
