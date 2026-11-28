import Image from "next/image";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  sizes?: string;
  priority?: boolean;
};

/**
 * The logo supplied by the owner (public/brand/kvn-logo-sm.png).
 * The source PNG has a solid black background, so it only works on dark
 * surfaces — `mix-blend-screen` drops the black and keeps chrome + red.
 */
export function Logo({ className, sizes = "120px", priority = false }: LogoProps) {
  return (
    <span className={cn("relative block h-10 w-[71px]", className)}>
      <Image
        src="/brand/kvn-logo-header.png"
        alt=""
        fill
        sizes={sizes}
        priority={priority}
        unoptimized
        fetchPriority={priority ? "high" : "auto"}
        className="object-contain mix-blend-screen"
      />
    </span>
  );
}
