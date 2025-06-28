"use client"
/**
 * Next.js Core.
 */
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
      <GoogleAnalyticsNextJs gaId={gaId} />
    </>
  )
}
