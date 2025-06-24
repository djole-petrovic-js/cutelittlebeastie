/**
 * Next.js Core.
 */
import Link from "next/link"
import Image from "next/image"
/**
 * Components.
 */
import Heading1 from "@/lib/components/typography/Heading1"
import Paragraph from "@/lib/components/typography/Paragraph"
import { Button } from "@/lib/components/shadcn/ui/button"
/**
 * Props.
 */
type HomeBeastiesListingProps = {
  beasties: {
    fullName: string
    description: string
    slug: string
    BeastiesImages: { imageUrl: string }[]
  }[]
}
/**
 * Display a list of beasties on the Home Page.
 */
export default function HomeBeastiesListing({ beasties }: HomeBeastiesListingProps) {
  return (
    <>
      <div className="bg-theme-gradient-blue-darker p-5">
        <Heading1>Beasties you will love!</Heading1>
      </div>

      {beasties.map((beastie, index) => {
        const orderFirst = index % 2 === 0 ? "order-1" : "order-2"
        const orderSecond = index % 2 === 0 ? "order-2" : "order-1"

        const gradientFrom =
          index % 2 === 0 ? "from-theme-gradient-blue-lighter" : "from-theme-gradient-blue-darker"
        const gradientVia =
          index % 2 === 0 ? "via-theme-gradient-blue-darker" : "via-theme-gradient-blue-lighter"
        const gradientTo =
          index % 2 === 0 ? "to-theme-gradient-blue-lighter" : "to-theme-gradient-blue-darker"

        return (
          <div
            key={beastie.slug}
            className={`flex flex-col gap-5 bg-gradient-to-r sm:flex-row ${gradientFrom} ${gradientVia} ${gradientTo} p-5`}
          >
            <div className={`w-full sm:w-1/2 ${orderFirst} flex items-center overflow-hidden`}>
              <Link href={`/beastie/${beastie.slug}`}>
                <Image
                  className="rounded-lg transition-transform duration-300 ease-in-out hover:scale-105"
                  src={beastie.BeastiesImages[0].imageUrl}
                  alt={beastie.fullName}
                  width={1920}
                  height={1080}
                  sizes="
                    (min-width: 640px) 50vw,
                    100vw
                  "
                />
              </Link>
            </div>

            <div
              className={`flex w-full flex-col items-center justify-center space-y-5 sm:w-1/2 ${orderSecond}`}
            >
              <Heading1>{beastie.fullName}</Heading1>

              <Paragraph>{beastie.description}</Paragraph>

              <div className="flex w-full justify-center">
                <Button className="w-1/3 cursor-pointer">
                  <Link href={`/beastie/${beastie.slug}`}>Find out more!</Link>
                </Button>
              </div>
            </div>
          </div>
        )
      })}
    </>
  )
}
