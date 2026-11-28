import { cn } from "@/lib/utils";

type LaneDividerProps = {
  className?: string;
  tone?: "dark" | "light";
};

/**
 * Dashed road-lane divider between sections.
 * Purely decorative — hidden from screen readers.
 */
export function LaneDivider({ className, tone = "dark" }: LaneDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "lane-divider",
        tone === "dark" ? "text-graphite-line" : "text-paper-line",
        className,
      )}
    />
  );
}
