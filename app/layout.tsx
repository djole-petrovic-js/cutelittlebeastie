/**
 * Next.js Core.
 */
import type { Metadata } from "next"
import Script from "next/script"
import { Roboto } from "next/font/google"
/**
 * Environment.
 */
import { GOOGLE_SITE_VERIFICATION, GOOGLE_ANALYTICS } from "@/lib/constants/environment"
/**
 * Components.
 */
import Navigation from "@/lib/components/view/Navigation"
import Footer from "@/lib/components/view/Footer"
import GoogleAnalytics from "@/lib/components/GoogleAnalytics"
/**
 * Global styles.
 */
import "./globals.css"
/**
 * Metadata for the entire application.
 */
export const metadata: Metadata = {
  authors: [{ name: "Djordje Petrovic" }, { name: "Milos Dodic" }],
  applicationName: "Cute little beastie",
  generator: "Next.js",
  other: {
    "google-site-verification": GOOGLE_SITE_VERIFICATION,
  },
}

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "900"],
  variable: "--font-roboto",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Cute little beastie",
            url: "https://www.cutelittlebeastie.com",
            sameAs: ["https://www.youtube.com/@cute_little_beastie"],
          })}
        </script>

        <script
          data-cookieconsent="ignore"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag("consent", "default", {
                ad_personalization: "denied",
                ad_storage: "denied",
                ad_user_data: "denied",
                analytics_storage: "denied",
                functionality_storage: "denied",
                personalization_storage: "denied",
                security_storage: "granted",
                wait_for_update: 500
              });
              gtag("set", "ads_data_redaction", true);
              gtag("set", "url_passthrough", false);
            `,
          }}
        />

        <Script
          id="Cookiebot"
          src="https://consent.cookiebot.com/uc.js"
          data-cbid="be17d934-919a-4d85-aa3f-400982d570ce"
          data-blockingmode="auto"
          strategy="afterInteractive"
        />
      </head>

      <body className={`${roboto.variable} text-theme-text-primary antialiased`}>
        <Navigation />

        {children}

        <Footer />

        {GOOGLE_ANALYTICS && <GoogleAnalytics gaId={GOOGLE_ANALYTICS} />}
      </body>
    </html>
  )
}
