/**
 * Next.js Core.
 */
import type { Metadata } from "next"
/**
 * Components.
 */
import SupportUsComponent from "@/app/(routes)/support-us/components/SupportUsComponent"
/**
 * Environment.
 */
import { SITE_BASE_URL } from "@/lib/constants/environment"
/**
 * Page metadata.
 */
export const metadata: Metadata = {
  title: "Support Us | Cute little beastie",
  description:
    "Help us keep going, support our work and make us smile! Your support means the world to us!",
  keywords: "cute little beastie, support us, donate, help us, community support",
  alternates: {
    canonical: `${SITE_BASE_URL}/support-us`,
  },
}
/**
 * Support Us Page.
 */
export default function SupportUsPage() {
  return <SupportUsComponent />
}
