import type { Metadata, Viewport } from "next";
import "./globals.css";
import { GrafitGlobalShell } from "@/components/grafit/GrafitGlobalShell";

export const viewport: Viewport = {
  themeColor: "#171719",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://pixvarse.com"),
  title: {
    default: "Grafit | Growth design and development for B2B tech",
    template: "%s",
  },
  description:
    "We partner with founders, growth, and marketing teams to turn websites into conversion engines. Webflow development, web design, branding, and CRO.",
  icons: {
    icon: [
      { url: "/grafit/images/favicon/favicon.svg", type: "image/svg+xml" },
      { url: "/grafit/images/favicon/favicon.png", type: "image/png" },
    ],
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
      </head>
      <body>
        <GrafitGlobalShell>{children}</GrafitGlobalShell>
      </body>
    </html>
  );
}
