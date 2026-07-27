import type { Metadata, Viewport } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { CookieConsentProvider } from "@/components/providers/cookie-consent-provider";
import { CookieBanner } from "@/components/ui/cookie-banner";
import { AutoThemeWatcher } from "@/components/providers/auto-theme-watcher";
import { AnimationProvider } from "@/components/providers/animation-provider";
import { Toaster } from "sonner";
import { ORGANIZATION_LOGO_URL, ORGANIZATION_NAME, ORGANIZATION_SAME_AS, SEO_BASE_URL } from "@/lib/seo-config";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SEO_BASE_URL),
  title: "Cartongesso e opere murarie a Riccione e Rimini | NikiTuttoFare",
  description: "Cartongesso, controsoffitti, opere murarie, tracce, piastrelle, tinteggiatura e automazione tapparelle a Riccione, Rimini e dintorni. Chiama Niki o scrivi su WhatsApp.",
  keywords: ["cartongessista Riccione", "cartongesso Rimini", "controsoffitto cartongesso Rimini", "opere murarie Riccione", "apertura tracce muro Rimini", "ripristino intonaco Riccione", "posa piastrelle Rimini", "piastrellista Riccione", "automazione tapparelle Riccione", "motorizzazione tapparelle Rimini", "manutenzione seconde case Riccione"],
  authors: [{ name: "NikiTuttoFare" }],
  openGraph: {
    title: "Cartongesso e opere murarie a Riccione e Rimini | NikiTuttoFare",
    description: "Un unico referente per modificare, ripristinare e completare i tuoi ambienti con cartongesso, muratura e finiture.",
    type: "website",
    url: SEO_BASE_URL,
  },
  twitter: {
    card: "summary",
    title: "Cartongesso e opere murarie a Riccione e Rimini | NikiTuttoFare",
    description: "Un unico referente per modificare, ripristinare e completare i tuoi ambienti.",
  },
  alternates: {
    canonical: SEO_BASE_URL,
  },
  icons: {
    icon: "/logo_ntf.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#0f172a",
};

import { MicrosoftClarity } from "@/components/analytics/microsoft-clarity";
import { VercelAnalyticsLazy } from "@/components/analytics/vercel-analytics-lazy";
import { MetaPixel } from "@/components/analytics/meta-pixel";
import { GoogleAnalytics } from "@/components/analytics/google-analytics";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const globalJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "HomeAndConstructionBusiness"],
        "@id": `${SEO_BASE_URL}#organization`,
        name: ORGANIZATION_NAME,
        url: SEO_BASE_URL,
        logo: ORGANIZATION_LOGO_URL,
        image: `${SEO_BASE_URL}/team-photo.png`,
        description: "Cartongesso, opere murarie, ripristini, piastrelle, tinteggiatura, automazione tapparelle e manutenzioni programmate.",
        telephone: "+393461027447",
        areaServed: [
          "Riccione",
          "Rimini",
          "Misano Adriatico",
          "Coriano",
          "Cattolica",
        ],
        makesOffer: [
          "Cartongesso e controsoffitti",
          "Opere murarie e ripristini",
          "Posa piastrelle e rivestimenti",
          "Tinteggiatura e finiture",
          "Automazione e manutenzione tapparelle",
          "Manutenzioni programmate",
        ].map((serviceType) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            serviceType,
          },
        })),
        sameAs: ORGANIZATION_SAME_AS,
      },
      {
        "@type": "WebSite",
        "@id": `${SEO_BASE_URL}#website`,
        url: SEO_BASE_URL,
        name: ORGANIZATION_NAME,
        publisher: {
          "@id": `${SEO_BASE_URL}#organization`,
        },
        inLanguage: "it-IT",
      },
    ],
  };

  return (
    <html lang="it" className={dmSans.variable} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalJsonLd) }}
        />
        {/* PWA Manifest */}
        <link rel="manifest" href="/manifest.json" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />

        {/* Performance Optimization: Preconnect to critical origins */}
        <link rel="preconnect" href="https://mqgkominidcysyakcbio.supabase.co" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://o4510796370214912.ingest.de.sentry.io" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://www.clarity.ms" />
        <link rel="preconnect" href="https://connect.facebook.net" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://www.google-analytics.com" />

        {/* Fallback DNS Prefetch */}
        <link rel="dns-prefetch" href="https://mqgkominidcysyakcbio.supabase.co" />
        <link rel="dns-prefetch" href="https://o4510796370214912.ingest.de.sentry.io" />
        <link rel="dns-prefetch" href="https://connect.facebook.net" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />

        {/*
          GDPR Compliance: Analytics scripts (Clarity, Meta Pixel, Vercel Analytics)
          are loaded conditionally based on CookieConsentProvider preferences.
          See components/providers/cookie-consent-provider.tsx
        */}
      </head>
      <body className={`${dmSans.className} antialiased`} suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <CookieConsentProvider>
            <AnimationProvider>
              <AutoThemeWatcher />
              {children}
              <CookieBanner />
              <Toaster />
              <VercelAnalyticsLazy />
              <MicrosoftClarity />
              <MetaPixel />
              <GoogleAnalytics />
            </AnimationProvider>
          </CookieConsentProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
