import { PIXVARSE_BRAND } from "@/data/brand";
import { BrandMark } from "@/components/ui/BrandIcon";

interface WhatsAppButtonProps {
  href?: string;
  label?: string;
  variant?: "dark" | "light";
  size?: "md" | "sm";
  className?: string;
}

export function WhatsAppOfficialIcon({ className = "h-4 w-4" }: { className?: string }) {
  return <BrandMark brand="whatsapp" surface="dark" className={className} />;
}

/**
 * Unified, conversion-ready Pixvarse WhatsApp CTA Button.
 * - Uses official WhatsApp icon (#25D366 accent)
 * - Clean label ("Chat on WhatsApp") without phone number clutter
 * - Subtle CSS-only infinite border breathe + soft light sweep (prefers-reduced-motion safe)
 */
export function WhatsAppButton({
  href = PIXVARSE_BRAND.contact.whatsappUrl,
  label = "Chat on WhatsApp",
  variant = "dark",
  size = "md",
  className = "",
}: WhatsAppButtonProps) {
  const isDark = variant === "dark";
  const padding = size === "sm" ? "px-4 py-2.5 text-xs" : "px-5 py-3 text-sm";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} (${PIXVARSE_BRAND.contact.whatsappDisplay})`}
      className={`group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-none border font-medium leading-none transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] active:scale-[0.98] select-none ${padding} ${
        isDark
          ? "wa-cta-border-breathe bg-[#1c1d22]/90 text-white hover:border-[#25D366]/70 hover:bg-[#22252a]"
          : "border-[#171719]/20 bg-white text-[#171719] hover:border-[#25D366] hover:bg-[#25D366]/[0.06]"
      } ${className}`}
    >
      {/* Subtle CSS-only soft infinite light sweep */}
      <span
        aria-hidden="true"
        className={`wa-cta-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent ${
          isDark ? "via-[#25D366]/15" : "via-[#25D366]/18"
        } to-transparent`}
      />

      {/* Hover directional accent bar */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-[#25D366] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
      />

      <span className="relative z-10 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#25D366]/15 text-[#25D366] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-hover:bg-[#25D366] group-hover:text-[#111114]">
        <WhatsAppOfficialIcon className="h-3.5 w-3.5" />
      </span>

      <span className="relative z-10 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5">
        {label}
      </span>
    </a>
  );
}
