"use client"
/**
 * Next.js Core.
 */
import Image from "next/image"
import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
/**
 * Components.
 */
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/lib/components/shadcn/ui/dialog"
import Heading2 from "@/lib/components/typography/Heading2"
/**
 * Props
 */
type BeastiesImageGalleryProps = {
  beastieShortName: string
  images: { src: string; alt: string }[]
}
/**
 * Display all available beasties images.
 * Open them in a dialog when clicked.
 */
export default function BeastiesImageGallery({
  beastieShortName,
  images,
}: BeastiesImageGalleryProps) {
  const [open, setOpen] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)

  if (!images || images.length === 0) {
    return null
  }

  const openImageModal = (index: number) => {
    setCurrentIndex(index)
    setOpen(true)
  }

  const showPrev = () => setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
  const showNext = () => setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))

  return (
    <>
      <div className="bg-theme-gradient-blue-darker p-5 text-center">
        <Heading2>Oh look! There&apos;s more images of {beastieShortName}!</Heading2>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Thumbnail Grid */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {images.map((image, index) => (
            <div
              key={index}
              onClick={(event) => {
                /**
                 * No point in opening the modal on small screens, since the images are not vertical.
                 */
                if (typeof window !== "undefined" && window.innerWidth < 640) {
                  return event.preventDefault()
                }

                openImageModal(index)
              }}
              className="group hover:border-primary relative aspect-square cursor-pointer overflow-hidden rounded-lg border-2 border-transparent transition-all duration-200"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-200 group-hover:scale-105"
                sizes="
                  (min-width: 1024px) 25vw,
                  (min-width: 768px) 33vw,
                  (min-width: 640px) 50vw,
                  100vw,
                "
              />
              <div className="absolute inset-0 bg-black/0 transition-colors duration-200 group-hover:bg-black/20" />
            </div>
          ))}
        </div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="w-9/12 bg-black">
            <DialogHeader>
              <DialogTitle>Beastie Image</DialogTitle>
            </DialogHeader>

            <div className="relative flex items-center justify-center">
              {/* Left Arrow */}
              <div role="button" className="absolute left-0 z-10 pl-2">
                <ChevronLeft
                  onClick={showPrev}
                  className="h-16 w-16 cursor-pointer rounded-sm bg-black/50"
                />
              </div>
              {/* </Button> */}
              {/* Image */}
              <div className="relative aspect-video w-full overflow-hidden rounded-lg">
                <Image
                  src={images[currentIndex].src}
                  alt={images[currentIndex].alt}
                  fill
                  className="object-contain"
                  sizes="100vw"
                />
              </div>
              {/* Right Arrow */}
              <div role="button" className="absolute right-0 z-10 pr-2">
                <ChevronRight
                  onClick={showNext}
                  className="h-16 w-16 cursor-pointer rounded-sm bg-black/50"
                />
              </div>
            </div>
          </DialogContent>
        </Dialog>

        <div className="text-muted-foreground hidden text-center sm:block">
          <p>Click on any image to view it in full size</p>
        </div>
      </div>
    </>
  )
}
