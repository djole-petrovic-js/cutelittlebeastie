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
  images: { src: string; fullName: string; slug: string }[]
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
                src={image.src}
                alt={`${image.fullName} image ${index + 1}`}
                width={1920}
                height={1080}
                priority={true}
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
