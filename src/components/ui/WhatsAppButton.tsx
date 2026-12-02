import { PIXVARSE_BRAND } from "@/data/brand";

interface WhatsAppButtonProps {
  href?: string;
  label?: string;
  variant?: "dark" | "light";
  size?: "md" | "sm";
  className?: string;
}

export function WhatsAppOfficialIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.016-1.297-4.984-4.328-5.141-4.531-.156-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.297.609-.375.813-.375.203 0 .406 0 .578.016.188.016.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.328-.313.516-.156.188-.328.406-.469.547-.156.156-.328.328-.141.641.188.313.844 1.391 1.813 2.25 1.25 1.109 2.297 1.453 2.609 1.609.313.156.484.125.672-.078.188-.203.781-.906.984-1.219.203-.313.406-.266.688-.156.281.109 1.797.844 2.109 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
    </svg>
  );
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
