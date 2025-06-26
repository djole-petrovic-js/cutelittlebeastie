"use client"
/**
 * Next.js Core.
 */
import { useState } from "react"
import { Heart, Copy, Share2, Youtube, Bitcoin, Wallet, Check } from "lucide-react"
/**
 * Environment.
 */
import { CONTACT_US_EMAIL } from "@/lib/constants/environment"
/**
 * Components.
 */
import { Button } from "@/lib/components/shadcn/ui/button"
import { Input } from "@/lib/components/shadcn/ui/input"
import { Label } from "@/lib/components/shadcn/ui/label"
import { Separator } from "@/lib/components/shadcn/ui/separator"
import Heading3 from "@/lib/components/typography/Heading3"
import Paragraph from "@/lib/components/typography/Paragraph"
import Heading1 from "@/lib/components/typography/Heading1"
import Heading2 from "@/lib/components/typography/Heading2"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/lib/components/shadcn/ui/card"
/**
 * Support us page!
 */
export default function SupportUsComponent() {
  const [copiedItem, setCopiedItem] = useState<string | null>(null)

  //   const patreonUrl = "https://patreon.com/yourproject"
  const siteUrl = process.env.NEXT_PUBLIC_SITE_BASE_URL || "https://cutelittlebeastie.com"
  const youtubeUrl = "https://youtube.com/@cute_little_beastie"
  // const contactUs
  /**
   * These are live Crypto wallets.
   * - BTC from Exodus wallet.
   * - USDT from cex.io.
   */
  const bitcoinWallet = "bc1qak3w4wrt239vc2v9tkw3jpupgjly7kcy5uc7tj"
  const usdtWallet = "TXDpUKtQAqpz1sdZWKsqeMuMVuozVjdDYS"

  const copyToClipboard = async (text: string, item: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedItem(item)

      setTimeout(() => setCopiedItem(null), 2000)
    } catch {}
  }

  const shareNative = async (
    item: string,
    shareOptions: { title: string; text: string; url: string },
  ) => {
    try {
      await navigator.share(shareOptions)
    } catch (error: unknown) {
      /**
       * If the user cancels the share action, navigator.share will throw an error.
       *
       * Try ofc to copy to clipboard, but skip if the error is due to user cancellation.
       */
      if (error instanceof Error) {
        const tryToCopyToClipboard = !error.message.includes("Share canceled")

        if (tryToCopyToClipboard) {
          copyToClipboard(shareOptions.url, item)
        }
      }
    }
  }

  return (
    <main className="from-theme-gradient-blue-lighter via-theme-gradient-blue-darker to-theme-gradient-blue-lighter bg-gradient-to-r">
      <div className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="mb-12 space-y-5 text-center">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-full">
            <Heart className="h-8 w-8 text-red-600" />
          </div>

          <Heading1>Support Our Website</Heading1>

          <Paragraph>
            Help us continue creating amazing content and maintaining this platform. Every
            contribution, no matter how small, makes a huge difference!
          </Paragraph>
        </div>

        <div className="mb-12 grid gap-8 md:grid-cols-2">
          {/* Patreon Support */}
          {/* Uncomment the block bellow, when everything is setup... */}
          {/* lg:grid-cols-3 - Add this class to the div above. */}
          {/* <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100">
                  <Heart className="h-5 w-5 text-orange-600" />
                </div>

                <div>
                  <CardTitle>
                    <Heading3>Patreon</Heading3>
                  </CardTitle>

                  <CardDescription>
                    <Paragraph>Monthly support</Paragraph>
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <Paragraph>
                Join our Patreon community and get exclusive perks, early access to content, and
                direct support.
              </Paragraph>

              <Button className="w-full bg-orange-500 hover:bg-orange-600">
                <Link href={patreonUrl} target="_blank" className="flex">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Support on Patreon
                </Link>
              </Button>
            </CardContent>
          </Card> */}

          {/* Share Website */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100">
                  <Share2 className="h-5 w-5 text-blue-600" />
                </div>

                <div>
                  <CardTitle>
                    <Heading2>Share Our Site</Heading2>
                  </CardTitle>

                  <CardDescription>
                    <Paragraph>Spread the word</Paragraph>
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <Label htmlFor="site-url" className="text-sm font-medium">
                Help us grow by sharing our website with your friends and social networks.
              </Label>

              <div className="space-y-2">
                <div className="flex gap-2">
                  <Input
                    id="site-url"
                    onClick={() => copyToClipboard(siteUrl, "Website URL")}
                    value={siteUrl}
                    readOnly
                    className="text-xs"
                  />

                  <Button
                    aria-label={
                      copiedItem === "Website URL" ? "Copied Website URL" : "Copy Website URL"
                    }
                    onClick={() => copyToClipboard(siteUrl, "Website URL")}
                  >
                    {copiedItem === "Website URL" ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                </div>

                <Button
                  className="w-full"
                  onClick={() =>
                    shareNative("Website URL", {
                      title: "Cute little beastie!",
                      text: "Beasties you will love! Welcome to Cute Little Beastie website!",
                      url: siteUrl,
                    })
                  }
                >
                  <Share2 className="mr-2 h-4 w-4" />
                  Share Website
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Share YouTube */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-100">
                  <Youtube className="h-5 w-5 text-red-600" />
                </div>

                <div>
                  <CardTitle className="text-lg">
                    <Heading2>YouTube Channel</Heading2>
                  </CardTitle>

                  <CardDescription>
                    <Paragraph>Subscribe &amp; share</Paragraph>
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <Label htmlFor="youtube-url" className="text-sm font-medium">
                Subscribe to our YouTube channel and share our videos with others. See you there!
              </Label>

              <div className="space-y-2">
                <div className="flex gap-2">
                  <Input
                    id="youtube-url"
                    onClick={() => copyToClipboard(youtubeUrl, "YouTube URL")}
                    value={youtubeUrl}
                    readOnly
                    className="text-xs"
                  />

                  <Button
                    aria-label={
                      copiedItem === "YouTube URL" ? "Copied YouTube URL" : "Copy YouTube URL"
                    }
                    onClick={() => copyToClipboard(youtubeUrl, "YouTube URL")}
                  >
                    {copiedItem === "YouTube URL" ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                </div>

                <Button
                  className="w-full"
                  onClick={() =>
                    shareNative("YouTube URL", {
                      title: "Cute little beastie YouTube Channel",
                      text: "Beasties you will love! Welcome to our YouTube channel!",
                      url: youtubeUrl,
                    })
                  }
                >
                  <Youtube className="mr-2 h-4 w-4" />
                  Share Channel
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Crypto Donations */}
        <div className="mt-12">
          <div className="mb-8 space-y-5 text-center">
            <Heading2>Cryptocurrency Donations</Heading2>

            <Paragraph>
              Support us with crypto donations. Every contribution helps us maintain and improve our
              services.
            </Paragraph>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Bitcoin */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-orange-100">
                    <Bitcoin className="h-6 w-6 text-orange-600" />
                  </div>

                  <div>
                    <CardTitle className="text-xl">
                      <Heading3>Bitcoin (BTC)</Heading3>
                    </CardTitle>

                    <CardDescription>
                      <Paragraph>Send Bitcoin to our wallet</Paragraph>
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="btc-wallet" className="text-sm font-medium">
                    Bitcoin Wallet Address
                  </Label>

                  <div className="mt-2 flex gap-2">
                    <Input
                      id="btc-wallet"
                      value={bitcoinWallet}
                      readOnly
                      className="font-mono text-xs"
                      onClick={() => copyToClipboard(bitcoinWallet, "Bitcoin wallet")}
                    />

                    <Button
                      aria-label={
                        copiedItem === "Bitcoin wallet"
                          ? "Copied Bitcoin wallet"
                          : "Copy Bitcoin wallet"
                      }
                      onClick={() => copyToClipboard(bitcoinWallet, "Bitcoin wallet")}
                    >
                      {copiedItem === "Bitcoin wallet" ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>

                <Paragraph>
                  Please double-check the address before sending. Bitcoin transactions are
                  irreversible.
                </Paragraph>
              </CardContent>
            </Card>

            {/* USDT */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100">
                    <Wallet className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">
                      <Heading3>USDT (Tether)</Heading3>
                    </CardTitle>

                    <CardDescription>
                      <Paragraph>Send USDT to our wallet</Paragraph>
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="usdt-wallet" className="text-sm font-medium">
                    USDT Wallet Address (TRC20)
                  </Label>

                  <div className="mt-2 flex gap-2">
                    <Input
                      id="usdt-wallet"
                      value={usdtWallet}
                      readOnly
                      className="font-mono text-xs"
                      onClick={() => copyToClipboard(usdtWallet, "USDT wallet")}
                    />

                    <Button
                      aria-label={
                        copiedItem === "USDT wallet" ? "Copied USDT wallet" : "Copy USDT wallet"
                      }
                      onClick={() => copyToClipboard(usdtWallet, "USDT wallet")}
                    >
                      {copiedItem === "USDT wallet" ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>

                <Paragraph>
                  This is an TRC20 address. Make sure to send USDT on the TRON (TRC20) network.
                </Paragraph>
              </CardContent>
            </Card>
          </div>
        </div>

        <Separator className="my-12" />

        {/* Thank You Section */}
        <div className="space-y-5 text-center">
          <Heading3>Thank You for Your Support!</Heading3>

          <Paragraph>
            Your support means everything to us. Regardless of how you choose to support us, we
            couldn&#39;t be more happy for your help.
          </Paragraph>

          <Paragraph>
            If you made a donation, please let us know! You can grab our email below.
          </Paragraph>

          <Button
            onClick={() => copyToClipboard(CONTACT_US_EMAIL, "Contact Email")}
            className="border-muted-foreground/20 w-full cursor-pointer rounded-lg border-2 border-dashed p-5 transition-colors select-none hover:bg-white/10 lg:w-1/2"
          >
            <code className="">
              {CONTACT_US_EMAIL}

              {copiedItem === "Contact Email" && <span className="ml-2 text-green-600">✓</span>}
            </code>
          </Button>
        </div>
      </div>
    </main>
  )
}
