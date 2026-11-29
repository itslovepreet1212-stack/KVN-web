import { cn } from "@/lib/utils";

type MonoLabelProps = {
  children: React.ReactNode;
  /** Apricot on night, periwinkle on night, or muted steel. */
  tone?: "amber" | "signal" | "steel";
  className?: string;
};

/** Small tracked label — eyebrows are Wix Madefor Text, not mono. */
export function MonoLabel({ children, tone = "amber", className }: MonoLabelProps) {
  const toneClass =
    tone === "amber" ? "text-accent-2" : tone === "signal" ? "text-accent" : "text-muted";

  return <span className={cn("label", toneClass, className)}>{children}</span>;
}
