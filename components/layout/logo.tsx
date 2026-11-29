import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  variant?: "dark" | "light";
  showTagline?: boolean;
};

/**
 * KVN Transport Inc. — precision vector emblem.
 *
 * Refined from the owner's chrome-and-signal-red truck emblem into a crisp,
 * resolution-independent SVG shield with aerodynamic highway ribbon and
 * three amber clearance markers. Works cleanly on both dark and light surfaces.
 */
export function Logo({ className, variant = "dark" }: LogoProps) {
  const frameFill = variant === "dark" ? "#0B0D13" : "#12151E";
  const frameStroke = variant === "dark" ? "rgba(255,255,255,0.18)" : "rgba(18,21,30,0.25)";

  return (
    <span className={cn("relative inline-flex shrink-0 items-center", className)}>
      <svg
        viewBox="0 0 180 76"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="kvn-chrome-logo" x1="0" y1="0" x2="180" y2="76" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="52%" stopColor="#E4E7EE" />
            <stop offset="100%" stopColor="#9FA7B5" />
          </linearGradient>
          <linearGradient id="kvn-crimson-logo" x1="12" y1="52" x2="168" y2="24" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C8221B" />
            <stop offset="58%" stopColor="#EF473A" />
            <stop offset="100%" stopColor="#F0AD3C" />
          </linearGradient>
        </defs>

        <path
          d="M14 5H166L175 14V62L166 71H14L5 62V14L14 5Z"
          fill={frameFill}
          stroke={frameStroke}
          strokeWidth="1.5"
        />

        {/* Highway clearance marker trio */}
        <rect x="74" y="10" width="8" height="2.5" rx="1.25" fill="#F0AD3C" />
        <rect x="86" y="10" width="8" height="2.5" rx="1.25" fill="#F0AD3C" />
        <rect x="98" y="10" width="8" height="2.5" rx="1.25" fill="#F0AD3C" />

        {/* K */}
        <path
          d="M27 21H37.5L35 35.5L49 21H62L45.5 37.5L58.5 55H45.5L36 41L33.5 55H23L27 21Z"
          fill="url(#kvn-chrome-logo)"
        />
        {/* V */}
        <path
          d="M67 21H78L82.5 43.5L94.5 21H105.5L87.5 55H76L67 21Z"
          fill="url(#kvn-chrome-logo)"
        />
        {/* N */}
        <path
          d="M111 21H121.5L131.5 41.5L135 21H145L139 55H128.5L118.5 34.5L115 55H105L111 21Z"
          fill="url(#kvn-chrome-logo)"
        />

        {/* Signal-crimson interstate ribbon */}
        <path
          d="M14 48.5C46 41.5 112 31.5 166 25.5L163.5 30.5C114 36.5 49 46.5 16 53.5L14 48.5Z"
          fill="url(#kvn-crimson-logo)"
        />

        {/* Precision road telemetry baseline */}
        <rect x="23" y="60.5" width="22" height="2" rx="1" fill="rgba(255,255,255,0.28)" />
        <rect x="51" y="60.5" width="12" height="2" rx="1" fill="#EF473A" />
        <rect x="69" y="60.5" width="76" height="2" rx="1" fill="rgba(255,255,255,0.14)" />
      </svg>
    </span>
  );
}
