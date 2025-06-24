"use client"
/**
 * Next.js Core.
 */
import { useEffect, useState } from "react"
import { Copy, Share, Youtube, Link, Check } from "lucide-react"
/**
 * Components.
 */
import { Button } from "@/lib/components/shadcn/ui/button"
import { Label } from "@/lib/components/shadcn/ui/label"
import { Input } from "@/lib/components/shadcn/ui/input"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/lib/components/shadcn/ui/dialog"
/**
 * Props
 */
type ShareContentProps = {
  youtubeId: string
}
/**
 * Share the current URL and YouTube link of the video provided.
 */
export default function ShareContent({ youtubeId }: ShareContentProps) {
  const [open, setOpen] = useState(false)
  const [copiedYoutube, setCopiedYoutube] = useState(false)
  const [copiedLink, setCopiedLink] = useState(false)

  const [urls, setUrls] = useState({
    youtubeId: "",
    shareUrl: "",
  })

  const copyToClipboard = async (text: string, type: "youtube" | "link") => {
    try {
      await navigator.clipboard.writeText(text)

      if (type === "youtube") {
        setCopiedYoutube(true)
        setTimeout(() => setCopiedYoutube(false), 2000)
      } else {
        setCopiedLink(true)
        setTimeout(() => setCopiedLink(false), 2000)
      }
    } catch {}
  }
  /**
   * Set the URLs on component mount, so it can be Server-Side Pre-Rendered (SSR).
   */
  useEffect(() => {
    setUrls({
      youtubeId: `https://youtube.com/watch?v=${youtubeId}`,
      shareUrl: window.location.href,
    })
  }, [setUrls, youtubeId])

  return (
    <div className="flex w-full items-center justify-center">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button className="flex w-full items-center gap-2">
            <Share className="h-4 w-4" />
            Share
          </Button>
        </DialogTrigger>

        <DialogContent className="w-11/12 bg-black lg:w-1/2">
          <DialogHeader>
            <DialogTitle>Share</DialogTitle>

            <DialogDescription>Choose how you&apos;d like to share.</DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            {/* YouTube Link Section */}
            <div className="space-y-2">
              <Label htmlFor="youtube-link" className="flex items-center gap-2 text-sm font-medium">
                <Youtube className="h-4 w-4 text-red-600" />
                YouTube Link
              </Label>

              <div className="flex space-x-2">
                <Input id="youtube-link" value={urls.youtubeId} readOnly className="flex-1" />

                <Button
                  type="button"
                  size="sm"
                  className="px-3"
                  onClick={() => copyToClipboard(urls.youtubeId, "youtube")}
                >
                  {copiedYoutube ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>
            </div>

            {/* Share Link Section */}
            <div className="space-y-2">
              <Label htmlFor="share-link" className="flex items-center gap-2 text-sm font-medium">
                <Link className="h-4 w-4 text-blue-600" />
                Share Link
              </Label>

              <div className="flex space-x-2">
                <Input id="share-link" value={urls.shareUrl} readOnly className="flex-1" />

                <Button
                  type="button"
                  size="sm"
                  className="px-3"
                  onClick={() => copyToClipboard(urls.shareUrl, "link")}
                >
                  {copiedLink ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
