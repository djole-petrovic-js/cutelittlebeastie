"use client"
/**
 * Next.js Core.
 */
import { GoogleAnalytics as GoogleAnalyticsNextJs } from "@next/third-parties/google"
/**
 * Constants.
 */
import Script from "next/script"
import { useCallback, useEffect, useState } from "react"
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
  const [isCookiebotLoaded, setIsCookiebotLoaded] = useState(false)
  const [consentGiven, setConsentGiven] = useState(false)

  const onCookiebotConsentReady = useCallback(() => {
    const gdprApplies = window.Cookiebot.regulations.gdprApplies
    const ccpaApplies = window.Cookiebot.regulations.ccpaApplies
    const lgpdApplies = window.Cookiebot.regulations.lgpdApplies

    if (!gdprApplies && !ccpaApplies && !lgpdApplies) {
      return setConsentGiven(true)
    }

    if (window.Cookiebot.consent.statistics) {
      return setConsentGiven(true)
    }

    const onCookiebotOnAccept = () => {
      window.Cookiebot.removeEventListener("CookiebotOnAccept", onCookiebotOnAccept)

      if (window.Cookiebot.consents.given.statistics) {
        setConsentGiven(true)
      }
    }

    window.addEventListener("CookiebotOnAccept", onCookiebotOnAccept)
  }, [])

  useEffect(() => {
    if (!isCookiebotLoaded || !window.Cookiebot || consentGiven) {
      return
    }

    window.addEventListener("CookiebotOnConsentReady", onCookiebotConsentReady)

    return () => {
      if (window.Cookiebot) {
        window.removeEventListener("CookiebotOnConsentReady", onCookiebotConsentReady)
      }
    }
  }, [isCookiebotLoaded, onCookiebotConsentReady, consentGiven])

  return (
    <>
      <Script
        id="Cookiebot"
        src="https://consent.cookiebot.com/uc.js"
        data-cbid="be17d934-919a-4d85-aa3f-400982d570ce"
        strategy="afterInteractive"
        onLoad={() => setIsCookiebotLoaded(true)}
      />

      {consentGiven && <GoogleAnalyticsNextJs gaId={gaId} />}
    </>
  )
}
