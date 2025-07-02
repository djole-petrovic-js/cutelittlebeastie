"use client"
/**
 * Next.js Core.
 */
import { PlayIcon } from "lucide-react"
import Image from "next/image"
/**
 * Props.
 */
type WatchOnYouTubeLinkProps = {
  beastieData: {
    youtubeId: string
    imageUrl: string
    fullName: string
  }
  primaryImageMetadata: {
    blurDataURL: string
    dimensions: {
      width: number
      height: number
    }
  }
}
/**
 * Show an image, with a play button.
 * Directs the user to the YouTube app or website.
 */
export default function WatchOnYouTubeLink({
  beastieData,
  primaryImageMetadata,
}: WatchOnYouTubeLinkProps) {
  /**
   * A bit of a AI slop... but it should work.
   *
   * General idea: On mobile, first try to open the video with the 'youtube'schema.
   * - If that fails, just open a new tab and that's it...
   *
   * In other cases, go straight to YouTube.
   */
  const handleClick = () => {
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)
    const appUrl = `youtube://www.youtube.com/watch?v=${beastieData.youtubeId}`
    const webUrl = `https://www.youtube.com/watch?v=${beastieData.youtubeId}`

    if (isMobile) {
      try {
        const newWindow = window.open(appUrl)
        /**
         * If the browser blocks or fails to open the app, newWindow is null
         */
        if (!newWindow) {
          window.open(webUrl, "_blank")
        } else {
          /**
           * Fallback: if the user stays on the page, open the link in the browser after 1s
           */
          setTimeout(() => {
            if (!newWindow.closed) {
              newWindow.location.href = webUrl
            }
          }, 1000)
        }
      } catch {
        /**
         * If something fails (pop-up blocker etc.), fallback
         */
        window.open(webUrl, "_blank")
      }
    } else {
      window.open(webUrl, "_blank")
    }
  }

  return (
    <div className="relative w-full cursor-pointer" onClick={handleClick}>
      <div className="aspect-video bg-black/50">
        <Image
          src={beastieData.imageUrl}
          alt={beastieData.fullName}
          width={primaryImageMetadata.dimensions.width}
          height={primaryImageMetadata.dimensions.height}
          priority={true}
          placeholder="blur"
          blurDataURL={primaryImageMetadata.blurDataURL}
          sizes="
            (min-width: 1024px) 66vw,
            100vw
          "
        />
      </div>

      {/* play button, absolute, position center */}
      <div className="absolute inset-0 flex items-center justify-center">
        <PlayIcon className="m-auto h-16 w-16 rounded-sm bg-black/50 p-1" />
      </div>
    </div>
  )
}
