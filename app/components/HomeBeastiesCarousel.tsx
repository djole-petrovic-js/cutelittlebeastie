"use client"
/**
 * Next.js Core.
 */
import Image from "next/image"
import Link from "next/link"
import Autoplay from "embla-carousel-autoplay"
/**
 * Components.
 */
import { Carousel, CarouselContent, CarouselItem } from "@/lib/components/shadcn/ui/carousel"
/**
 * Props
 */
type HomeCarouselProps = {
  images: {
    fullName: string
    slug: string
    imageMetadata: {
      imageFullUrl: string
      dimensions: {
        width: number
        height: number
      }
      blurDataURL: string
    }
  }[]
}
/**
 * Simple carousel for the Home Page.
 */
export default function HomeBeastiesCarousel({ images }: HomeCarouselProps) {
  return (
    <Carousel
      plugins={[
        Autoplay({
          delay: 2000,
        }),
      ]}
    >
      <CarouselContent>
        {images.map((image, index) => (
          <CarouselItem key={index}>
            <Link href={`/beastie/${image.slug}`}>
              <Image
                src={image.imageMetadata.imageFullUrl}
                alt={`${image.fullName} image ${index + 1}`}
                width={image.imageMetadata.dimensions.width}
                height={image.imageMetadata.dimensions.height}
                priority={true}
                placeholder="blur"
                blurDataURL={image.imageMetadata.blurDataURL}
                sizes="
                (min-width: 768px) 66vw,
                100vw
              "
              />
            </Link>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  )
}
