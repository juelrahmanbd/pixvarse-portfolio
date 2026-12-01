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
    "group inline-flex items-center justify-between gap-3 rounded-none border text-sm font-medium leading-none transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5b5bf6] select-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

  const styles = {
    light: "bg-[#fafafa] text-[#171719] border-[#fafafa] hover:bg-white",
    dark: "bg-[#171719] text-[#fafafa] border-[#171719] hover:bg-[#27272a]",
    "outline-dark":
      "bg-transparent text-[#fafafa] border-white/20 hover:border-white/50 hover:bg-white/5",
    "outline-light":
      "bg-white text-[#171719] border-black/15 hover:border-black/40 hover:bg-neutral-50",
  }[variant];

  const arrowBoxStyles = {
    light: "bg-[#27272a] text-[#fafafa]",
    dark: "bg-[#2e2e34] text-[#fafafa]",
    "outline-dark": "bg-white/10 text-[#fafafa]",
    "outline-light": "bg-[#171719]/10 text-[#171719]",
  }[variant];

  const content = (
    <>
      <span className={showArrowBox ? "pl-4 py-3" : "px-5 py-3"}>{children}</span>
      {showArrowBox && (
        <span
          className={`flex h-9 w-9 mr-0.5 items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 ${arrowBoxStyles}`}
          aria-hidden="true"
        >
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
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
