import React from "react";

interface PixvarseLogoProps {
  className?: string;
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg";
}

export function PixvarseLogo({
  className = "",
  showWordmark = true,
  size = "md",
}: PixvarseLogoProps) {
  const markSize = size === "sm" ? 20 : size === "lg" ? 28 : 24;
  const fontSize = size === "sm" ? "0.95rem" : size === "lg" ? "1.3rem" : "1.1rem";

  return (
    <span
      className={`inline-flex items-center gap-2.5 select-none ${className}`}
      style={{ lineHeight: 1 }}
    >
      <svg
        className="shrink-0"
        width={markSize}
        height={markSize}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <polygon
          points="18,3 31,10.5 31,25.5 18,33 5,25.5 5,10.5"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <polygon
          points="18,9.5 25.4,13.75 25.4,22.25 18,26.5 10.6,22.25 10.6,13.75"
          stroke="#455CF5"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <circle cx="18" cy="18" r="2.75" fill="currentColor" />
      </svg>
      {showWordmark && (
        <span
          style={{
            fontFamily: '"Aeonik Pro", "Coanda", sans-serif',
            fontWeight: 600,
            fontSize,
            letterSpacing: "0.09em",
            textTransform: "uppercase",
          }}
        >
          PIXVARSE
        </span>
      )}
    </span>
  );
}
