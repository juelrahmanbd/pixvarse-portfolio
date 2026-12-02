import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { PIXVARSE_BRAND } from "@/data/brand";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(PIXVARSE_BRAND.siteUrl),
  title: {
    default: "Pixvarse — WordPress Development, Custom Web & Software Agency",
    template: "%s",
  },
  description:
    "Pixvarse is a digital development agency in Dhaka, Bangladesh specializing in flagship WordPress development, Elementor, Divi 5, WooCommerce, custom Next.js & Laravel software, and Technical SEO.",
  alternates: {
    canonical: PIXVARSE_BRAND.siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: PIXVARSE_BRAND.siteUrl,
    siteName: "Pixvarse",
    title: "Pixvarse — Flagship WordPress, Custom Web & Software Engineering",
    description:
      "Founder-led digital development agency in Dhaka, Bangladesh crafting flagship WordPress websites, web applications, and digital growth systems.",
    images: [
      {
        url: "/assets/images/pixvarse-og.svg",
        width: 1200,
        height: 630,
        alt: "Pixvarse — WordPress & Custom Digital Development Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pixvarse — WordPress & Custom Digital Development",
    description:
      "Flagship WordPress development, custom web apps, software engineering, and technical SEO from Dhaka, Bangladesh.",
    images: ["/assets/images/pixvarse-og.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${PIXVARSE_BRAND.siteUrl}/#organization`,
        name: "Pixvarse",
        url: PIXVARSE_BRAND.siteUrl,
        logo: `${PIXVARSE_BRAND.siteUrl}/assets/logos/pixvarse-wordmark.svg`,
        email: PIXVARSE_BRAND.contact.primaryEmail,
        telephone: "+8801304555973",
        founder: {
          "@type": "Person",
          name: PIXVARSE_BRAND.founder.name,
          jobTitle: PIXVARSE_BRAND.founder.role,
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Dhaka",
          addressCountry: "BD",
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "sales",
            email: PIXVARSE_BRAND.contact.primaryEmail,
            telephone: "+8801304555973",
          },
          {
            "@type": "ContactPoint",
            contactType: "customer support",
            email: PIXVARSE_BRAND.contact.supportEmail,
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${PIXVARSE_BRAND.siteUrl}/#website`,
        url: PIXVARSE_BRAND.siteUrl,
        name: "Pixvarse",
        publisher: {
          "@id": `${PIXVARSE_BRAND.siteUrl}/#organization`,
        },
      },
    ],
  };

  return (
    <html lang="en" className={`${plusJakarta.variable} ${spaceMono.variable}`}>
      <body className="min-h-screen bg-[#171719] text-[#fafafa] antialiased selection:bg-[#5b5bf6] selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <MotionProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <CookieConsent />
        </MotionProvider>
      </body>
    </html>
  );
}
