import {
  siElementor,
  siGithub,
  siLaravel,
  siNextdotjs,
  siReact,
  siTailwindcss,
  siTypescript,
  siWhatsapp,
  siWoocommerce,
  siWordpress,
} from "simple-icons";

export type BrandKey =
  | "wordpress"
  | "elementor"
  | "divi5"
  | "woocommerce"
  | "nextjs"
  | "react"
  | "laravel"
  | "typescript"
  | "tailwind"
  | "technical-seo"
  | "whatsapp"
  | "github";

interface BrandSpec {
  label: string;
  path: string;
  viewBox?: string;
  /** Official brand hex on dark backgrounds */
  darkColor: string;
  /** Official brand hex on light backgrounds (WCAG-readable) */
  lightColor: string;
  /** Optional optical scale factor for visual balance */
  scale?: number;
}

const BRAND_REGISTRY: Record<BrandKey, BrandSpec> = {
  wordpress: {
    label: "WordPress",
    path: siWordpress.path,
    darkColor: "#3897C8",
    lightColor: `#${siWordpress.hex}`, // #21759B
  },
  elementor: {
    label: "Elementor Pro",
    path: siElementor.path,
    darkColor: "#E83E7E",
    lightColor: `#${siElementor.hex}`, // #92003B
    scale: 0.94,
  },
  divi5: {
    label: "Divi 5",
    // Clean geometric Divi monogram (circle + D core) representing Elegant Themes Divi
    path: "M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm1.1 14.5H9.2V7.5h3.9c2.75 0 4.6 1.8 4.6 4.5s-1.85 4.5-4.6 4.5zm-.2-6.85h-1.45v4.7h1.45c1.55 0 2.45-.92 2.45-2.35s-.9-2.35-2.45-2.35z",
    darkColor: "#9D6BFF",
    lightColor: "#7B42F6",
  },
  woocommerce: {
    label: "WooCommerce",
    path: siWoocommerce.path,
    darkColor: "#B678AB",
    lightColor: `#${siWoocommerce.hex}`, // #96588A
    scale: 1.38,
  },
  nextjs: {
    label: "Next.js",
    path: siNextdotjs.path,
    darkColor: "#FFFFFF",
    lightColor: "#000000",
  },
  react: {
    label: "React",
    path: siReact.path,
    darkColor: `#${siReact.hex}`, // #61DAFB
    lightColor: "#087EA4",
  },
  laravel: {
    label: "Laravel",
    path: siLaravel.path,
    darkColor: `#${siLaravel.hex}`, // #FF2D20
    lightColor: `#${siLaravel.hex}`,
  },
  typescript: {
    label: "TypeScript",
    path: siTypescript.path,
    darkColor: "#4D94E0",
    lightColor: `#${siTypescript.hex}`, // #3178C6
    scale: 0.92,
  },
  tailwind: {
    label: "Tailwind CSS",
    path: siTailwindcss.path,
    darkColor: `#${siTailwindcss.hex}`, // #06B6D4
    lightColor: "#0284C7",
  },
  "technical-seo": {
    label: "Technical SEO",
    path: "M12 3a9 9 0 0 0-9 9c0 2.85 1.33 5.39 3.4 7.04l1.4-1.76A6.75 6.75 0 0 1 5.25 12a6.75 6.75 0 1 1 13.5 0 6.7 6.7 0 0 1-2.55 5.28l1.4 1.76A8.96 8.96 0 0 0 21 12a9 9 0 0 0-9-9zm3.88 6.12-4.65 3.1a1.5 1.5 0 1 0 1.55 2.56l3.1-4.66z",
    darkColor: "#34D399",
    lightColor: "#059669",
  },
  whatsapp: {
    label: "WhatsApp",
    path: siWhatsapp.path,
    darkColor: `#${siWhatsapp.hex}`, // #25D366
    lightColor: `#${siWhatsapp.hex}`,
  },
  github: {
    label: "GitHub",
    path: siGithub.path,
    darkColor: "#FFFFFF",
    lightColor: `#${siGithub.hex}`, // #181717
  },
};

const NAME_TO_KEY: Record<string, BrandKey> = {
  wordpress: "wordpress",
  elementor: "elementor",
  "elementor pro": "elementor",
  divi: "divi5",
  divi5: "divi5",
  "divi 5": "divi5",
  woocommerce: "woocommerce",
  "next.js": "nextjs",
  nextjs: "nextjs",
  react: "react",
  laravel: "laravel",
  typescript: "typescript",
  "tailwind css": "tailwind",
  tailwind: "tailwind",
  "technical seo": "technical-seo",
  "technical-seo": "technical-seo",
  whatsapp: "whatsapp",
  github: "github",
};

export function resolveBrandKey(nameOrKey: string): BrandKey {
  if (nameOrKey in BRAND_REGISTRY) return nameOrKey as BrandKey;
  const normalized = nameOrKey.trim().toLowerCase();
  return NAME_TO_KEY[normalized] ?? "wordpress";
}

interface BrandMarkProps {
  brand: BrandKey | string;
  surface?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const MARK_SIZES = {
  sm: "h-4 w-4",
  md: "h-5 w-5",
  lg: "h-6 w-6",
};

export function BrandMark({
  brand,
  surface = "dark",
  size = "md",
  className = "",
}: BrandMarkProps) {
  const key = resolveBrandKey(brand);
  const spec = BRAND_REGISTRY[key];
  const color = surface === "dark" ? spec.darkColor : spec.lightColor;
  const scale = spec.scale ?? 1;

  return (
    <svg
      viewBox={spec.viewBox ?? "0 0 24 24"}
      fill={color}
      aria-hidden="true"
      className={`${MARK_SIZES[size]} shrink-0 transition-transform duration-200 ${className}`}
      style={scale !== 1 ? { transform: `scale(${scale})` } : undefined}
    >
      <path d={spec.path} />
    </svg>
  );
}

interface BrandLockupProps {
  brand: BrandKey | string;
  label?: string;
  subtitle?: string;
  surface?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function BrandLockup({
  brand,
  label,
  subtitle,
  surface = "dark",
  size = "md",
  className = "",
}: BrandLockupProps) {
  const key = resolveBrandKey(brand);
  const spec = BRAND_REGISTRY[key];
  const displayLabel = label ?? spec.label;
  const textColor = surface === "dark" ? "text-[#F5F5F7]" : "text-[#171719]";
  const subColor = surface === "dark" ? "text-[#92929D]" : "text-[#62626B]";
  const textSize =
    size === "sm"
      ? "text-xs font-semibold"
      : size === "lg"
        ? "text-[15px] font-semibold"
        : "text-[13.5px] font-semibold";

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap ${className}`}>
      <BrandMark brand={key} surface={surface} size={size} />
      <span className="min-w-0 leading-tight">
        <span className={`block tracking-[-0.015em] ${textSize} ${textColor}`}>
          {displayLabel}
        </span>
        {subtitle ? (
          <span className={`mt-0.5 block font-mono text-[10px] tracking-[0.04em] ${subColor}`}>
            {subtitle}
          </span>
        ) : null}
      </span>
    </span>
  );
}
