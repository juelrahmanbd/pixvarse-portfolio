import Link from "next/link";

interface PixvarseLogoProps {
  tone?: "dark" | "light";
  compact?: boolean;
  className?: string;
}

/**
 * PIXVARSE Official Brand Identity Slot
 *
 * Designed as an editable geometric SVG mark + wordmark so swapping in a
 * custom final logo later only requires editing this single component or
 * replacing /public/assets/logos/pixvarse-wordmark.svg.
 */
export function PixvarseLogo({
  tone = "light",
  compact = false,
  className = "",
}: PixvarseLogoProps) {
  const fg = tone === "dark" ? "#171719" : "#FAFAFA";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className="h-6 w-6 shrink-0"
      >
        <polygon
          points="18,3.5 30.5,10.75 30.5,25.25 18,32.5 5.5,25.25 5.5,10.75"
          stroke={fg}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <polygon
          points="18,9.5 25.2,13.7 25.2,22.3 18,26.5 10.8,22.3 10.8,13.7"
          stroke="#818CF8"
          strokeWidth="1.45"
          strokeLinejoin="round"
        />
        <circle cx="18" cy="18" r="2.75" fill={fg} />
      </svg>
      {!compact && (
        <span
          style={{ color: fg }}
          className="font-sans text-[15px] font-bold tracking-[0.14em] uppercase"
        >
          PIXVARSE
        </span>
      )}
    </span>
  );
}

export function PixvarseLogoLink(props: PixvarseLogoProps) {
  return (
    <Link href="/" aria-label="Pixvarse Home" className="inline-flex items-center focus:outline-none">
      <PixvarseLogo {...props} />
    </Link>
  );
}
