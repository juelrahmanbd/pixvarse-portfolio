import type { Metadata, Viewport } from "next";
import "./globals.css";
import { GrafitGlobalShell } from "@/components/grafit/GrafitGlobalShell";
import { PIXVARSE_BRAND } from "@/data/brand";

export const viewport: Viewport = {
  themeColor: "#171719",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(PIXVARSE_BRAND.siteUrl),
  title: {
    default: `${PIXVARSE_BRAND.displayName} — ${PIXVARSE_BRAND.tagline}`,
    template: `%s | ${PIXVARSE_BRAND.displayName}`,
  },
  description: PIXVARSE_BRAND.description,
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: PIXVARSE_BRAND.siteUrl,
    siteName: PIXVARSE_BRAND.displayName,
    title: `${PIXVARSE_BRAND.displayName} — ${PIXVARSE_BRAND.tagline}`,
    description: PIXVARSE_BRAND.description,
    images: [
      {
        url: PIXVARSE_BRAND.ogImage,
        width: 1200,
        height: 630,
        alt: `${PIXVARSE_BRAND.displayName} — ${PIXVARSE_BRAND.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PIXVARSE_BRAND.displayName} — ${PIXVARSE_BRAND.tagline}`,
    description: PIXVARSE_BRAND.description,
    images: [PIXVARSE_BRAND.ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${PIXVARSE_BRAND.siteUrl}/#organization`,
        name: PIXVARSE_BRAND.displayName,
        url: PIXVARSE_BRAND.siteUrl,
        logo: `${PIXVARSE_BRAND.siteUrl}/icon-512.png`,
        email: PIXVARSE_BRAND.contact.email,
        telephone: PIXVARSE_BRAND.contact.whatsappNumber,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Dhaka",
          addressCountry: "BD",
        },
        founder: {
          "@id": `${PIXVARSE_BRAND.siteUrl}/#founder`,
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "sales",
            email: PIXVARSE_BRAND.contact.email,
            telephone: PIXVARSE_BRAND.contact.whatsappNumber,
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
        name: PIXVARSE_BRAND.displayName,
        publisher: {
          "@id": `${PIXVARSE_BRAND.siteUrl}/#organization`,
        },
      },
      {
        "@type": "Person",
        "@id": `${PIXVARSE_BRAND.siteUrl}/#founder`,
        name: PIXVARSE_BRAND.founder.name,
        jobTitle: PIXVARSE_BRAND.founder.title,
        image: `${PIXVARSE_BRAND.siteUrl}${PIXVARSE_BRAND.founder.image}`,
        worksFor: {
          "@id": `${PIXVARSE_BRAND.siteUrl}/#organization`,
        },
      },
    ],
  };

  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.2/src/regular/style.css"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/@phosphor-icons/web@2.1.2/src/duotone/style.css"
        />
        <link rel="stylesheet" href="/grafit/styles/BaseLayout.css" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <GrafitGlobalShell>{children}</GrafitGlobalShell>
      </body>
    </html>
  );
}
