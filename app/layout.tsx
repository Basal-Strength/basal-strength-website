import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "../styles/offerings.css";
import { ReviewBanner } from "@/components/layout/ReviewBanner";
import { SourceCapture } from "@/components/ui/BookLink";
import { VisitCounter } from "@/components/ui/VisitCounter";
import { JsonLd } from "@/components/ui/JsonLd";
import {
  businessSchema,
  HOME_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo";
import { Antonio, Inter } from "next/font/google";

const gelasio = localFont({
  src: "../public/fonts/Gelasio-VariableFont_wght.ttf",
  variable: "--font-gelasio",
});

const ibmPlexMono = localFont({
  src: [
    {
      path: "../public/fonts/IBMPlexMono-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/IBMPlexMono-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/IBMPlexMono-SemiBold.ttf",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-ibm-mono",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const antonio = Antonio({
  subsets: ["latin"],
  variable: "--font-antonio",
});

// Site-wide defaults. Each page sets its own title, description, canonical
// link and social preview through pageMeta() in lib/seo.ts.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  description: HOME_DESCRIPTION,
  openGraph: { siteName: SITE_NAME, locale: "en_US", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // The font variables sit on <html>, not <body>: globals.css reads them at
    // :root, and a variable defined lower down is thrown away there.
    <html
      lang="en"
      className={`${inter.variable} ${antonio.variable} ${gelasio.variable} ${ibmPlexMono.variable}`}
    >
      <body className="antialiased">
        <JsonLd data={businessSchema()} />
        <SourceCapture />
        {/* Visit counts by page, partner (src) and channel (via). See VisitCounter. */}
        <VisitCounter />
        <ReviewBanner />
        {children}
      </body>
    </html>
  );
}
