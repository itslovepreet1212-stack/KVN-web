import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  /** Mono eyebrow, e.g. "01 — Services" or "Verify us". */
  label: string;
  /** Main heading text. */
  title: React.ReactNode;
  /** Optional supporting paragraph. */
  lede?: React.ReactNode;
  /** Light sections use dark text. */
  tone?: "dark" | "light";
  className?: string;
  /** Heading level for the document outline. */
  as?: "h1" | "h2" | "h3";
  /** Anchors the heading so in-page links can target it. */
  id?: string;
};

/**
 * The standard section header: mono label, big Archivo heading, optional lede.
 * Used by every section so rhythm stays consistent across pages.
 */
export function SectionHeading({
  label,
  title,
  lede,
  tone = "dark",
  className,
  as: Heading = "h2",
  id,
}: SectionHeadingProps) {
  const isDark = tone === "dark";

  return (
    <div className={cn("max-w-3xl", className)}>
      <p
        className={cn(
          "label flex items-center gap-3",
          isDark ? "text-amber" : "text-signal",
        )}
      >
        <span aria-hidden className={cn("h-px w-8", isDark ? "bg-amber" : "bg-signal")} />
        {label}
      </p>
      <Heading
        id={id}
        className={cn(
          "wide mt-5 font-display text-h2 font-bold",
          isDark ? "text-paper" : "text-ink",
        )}
      >
        {title}
      </Heading>
      {lede && (
        <p
          className={cn(
            "mt-5 max-w-2xl text-lede",
            isDark ? "text-steel" : "text-steel-ink",
          )}
        >
          {lede}
        </p>
      )}
    </div>
  );
}
