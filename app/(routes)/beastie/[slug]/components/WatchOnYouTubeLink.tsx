"use client"
/**
 * Next.js Core.
 */
import Image from "next/image"
import Link from "next/link"
import { PlayIcon } from "lucide-react"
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
  return (
    <Link href={`https://www.youtube.com/watch?v=${beastieData.youtubeId}`} target="_blank">
      <div className="relative w-full">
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
    </Link>
  )
}
