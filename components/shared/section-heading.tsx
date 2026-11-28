import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  /** Short eyebrow, e.g. "01 — Services" or "Verify us". */
  label: string;
  /** Main heading text. */
  title: React.ReactNode;
  /** Optional supporting paragraph. */
  lede?: React.ReactNode;
  /** Light sections use dark text; dark proof rails use paper text. */
  tone?: "dark" | "light";
  className?: string;
  /** Heading level for the document outline. */
  as?: "h1" | "h2" | "h3";
  /** Anchors the heading so in-page links can target it. */
  id?: string;
};

/** Eyebrow above the heading in the same column — never beside it. */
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
    <div className={cn("max-w-2xl", className)}>
      <p className={cn("label", isDark ? "text-amber" : "text-signal-ink")}>{label}</p>
      <Heading
        id={id}
        className={cn(
          "mt-4 font-display text-h2 font-semibold tracking-tight",
          isDark ? "text-white" : "text-ink",
        )}
      >
        {title}
      </Heading>
      {lede && (
        <p className={cn("mt-4 max-w-xl text-lede", isDark ? "text-steel" : "text-steel-ink")}>
          {lede}
        </p>
      )}
    </div>
  );
}
