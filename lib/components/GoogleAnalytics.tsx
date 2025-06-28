"use client"
/**
 * Next.js Core.
 */
import Script from "next/script"
import { GoogleAnalytics as GoogleAnalyticsNextJs } from "@next/third-parties/google"
/**
 * Props.
 */
type GoogleAnalyticsProps = {
  gaId: string
}
/**
 * Initialize Google Analytics, if the Google Analytics ID is set.
 */
export default function GoogleAnalytics({ gaId }: GoogleAnalyticsProps) {
  return (
    <>
      <Script
        id="Cookiebot"
        src="https://consent.cookiebot.com/uc.js"
        data-cbid="be17d934-919a-4d85-aa3f-400982d570ce"
        strategy="afterInteractive"
      />

      <GoogleAnalyticsNextJs gaId={gaId} />
    </>
  )
}
