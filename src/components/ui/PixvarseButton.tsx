import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface PixvarseButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: "light" | "dark" | "outline-dark" | "outline-light";
  showArrowBox?: boolean;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
}

export function PixvarseButton({
  href,
  onClick,
  children,
  variant = "light",
  showArrowBox = true,
  className = "",
  type = "button",
  disabled = false,
}: PixvarseButtonProps) {
  const base =
    "group relative inline-flex items-center justify-between gap-3 overflow-hidden rounded-none border text-sm font-medium leading-none transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5b5bf6] active:scale-[0.99] select-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

  const styles = {
    light: "bg-[#fafafa] text-[#171719] border-[#fafafa] hover:bg-white hover:shadow-[0_6px_24px_rgba(91,91,246,0.16)]",
    dark: "bg-[#171719] text-[#fafafa] border-[#171719] hover:bg-[#1e1f26] hover:border-[#5b5bf6]/60",
    "outline-dark":
      "bg-transparent text-[#fafafa] border-white/20 hover:border-white/55 hover:bg-white/[0.06]",
    "outline-light":
      "bg-white text-[#171719] border-black/15 hover:border-[#171719]/45 hover:bg-neutral-50",
  }[variant];

  const arrowBoxStyles = {
    light: "bg-[#27272a] text-[#fafafa] group-hover:bg-[#5b5bf6]",
    dark: "bg-[#2e2e34] text-[#fafafa] group-hover:bg-[#5b5bf6]",
    "outline-dark": "bg-white/10 text-[#fafafa] group-hover:bg-[#5b5bf6]",
    "outline-light": "bg-[#171719]/10 text-[#171719] group-hover:bg-[#171719] group-hover:text-white",
  }[variant];

  const sheenVia =
    variant === "light" || variant === "outline-light"
      ? "via-[#5b5bf6]/10"
      : "via-white/10";

  const content = (
    <>
      {/* Directional highlight sweep across button */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-full skew-x-[-18deg] bg-gradient-to-r from-transparent ${sheenVia} to-transparent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[240%] group-focus-visible:translate-x-[240%]`}
      />

      <span
        className={`relative z-10 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 ${
          showArrowBox ? "pl-4 py-3" : "px-5 py-3"
        }`}
      >
        {children}
      </span>

      {showArrowBox && (
        <span
          className={`relative z-10 mr-0.5 flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden transition-colors duration-300 ${arrowBoxStyles}`}
          aria-hidden="true"
        >
          {/* Outgoing primary arrow */}
          <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-7 group-focus-visible:translate-x-7" />
          {/* Incoming secondary arrow */}
          <ArrowRight className="absolute h-4 w-4 -translate-x-7 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-focus-visible:translate-x-0" />
        </span>
      )}
    </>
  );

  if (href) {
    const isExternal = href.startsWith("http") || href.startsWith("mailto:");
    if (isExternal) {
      return (
        <a
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          className={`${base} ${styles} ${className}`}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={`${base} ${styles} ${className}`}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={`${base} ${styles} ${className}`}>
      {content}
    </button>
  );
}
