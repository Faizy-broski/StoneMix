import type { Metadata } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import Script from "next/script";
import { MotionProvider } from "@/components/motion/reveal";
import { StickyContact } from "@/components/site/sticky-contact";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

// Static weights (not the variable font): the variable build has overlapping
// contours that show through the outlined hero headline.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Stonemix — Volumetric Concrete Mixed On Site | Surrey & SW London",
  description:
    "Concrete mixed fresh on site by volume, concrete pumping and screed across Surrey and south-west London since 2011. Free quotes: 07865 395111.",
  alternates: { canonical: "/" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  // Browser extensions stamp their own attributes on <html>/<body> before
  // React hydrates; ignore those mismatches (this only covers these two tags).
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <Script id="gtm-nb4hz6rq-init" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-NB4HZ6RQ"
          strategy="beforeInteractive"
        />
      </head>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-KJX3G989"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
        <MotionProvider>{children}</MotionProvider>
        <StickyContact />
      </body>
    </html>
  );
}
