/**
 * Next.js Core.
 */
import Link from "next/link"
import Image from "next/image"
import type { Metadata } from "next"
/**
 * Database.
 */
import { db } from "@/lib/database/db"
/**
 * Components.
 */
import HomeBeastiesCarousel from "@/app/components/HomeBeastiesCarousel"
import HomeBeastiesListing from "@/app/components/HomeBeastiesListing"
import { Button } from "@/lib/components/shadcn/ui/button"
import Heading1 from "@/lib/components/typography/Heading1"
import Paragraph from "@/lib/components/typography/Paragraph"
import Heading2 from "@/lib/components/typography/Heading2"
import Heading3 from "@/lib/components/typography/Heading3"
/**
 * Page metadata.
 */
export const metadata: Metadata = {
  title: "Cute little beastie",
  description:
    "Welcome to Cute Little Beastie! Discover adorable cartoon characters, explore digital cartoons, and find your favorite animated beastie to enjoy and share.",
  keywords: "cute little beastie, digital cartoons, animated characters, fun cartoons",
}
/**
 * Home Page.
 *
 * Display the latest beasties (Carousel, Highlighted Beasties, etc.)
 */
export default async function Home() {
  const beasties = await db.query.Beasties.findMany({
    columns: {
      fullName: true,
      description: true,
      slug: true,
    },
    with: {
      BeastiesImages: {
        columns: {
          imageUrl: true,
        },
        where: (BeastiesImages, { and, eq }) =>
          and(eq(BeastiesImages.type, "landscape"), eq(BeastiesImages.primaryImage, 1)),
        limit: 1,
      },
    },
    orderBy: (Beasties, { desc }) => desc(Beasties.id),
    limit: 4,
  })

  return (
    <main>
      <div className="from-theme-gradient-blue-lighter via-theme-gradient-blue-darker to-theme-gradient-blue-lighter flex flex-col gap-2 bg-gradient-to-r md:flex-row">
        <div className="relative w-full md:w-2/3">
          <HomeBeastiesCarousel
            images={beasties.map((beastie) => ({
              src: beastie.BeastiesImages[0].imageUrl,
              fullName: beastie.fullName,
              slug: beastie.slug,
            }))}
          />

          <div className="absolute top-6 left-6 hidden w-11/12 flex-col justify-start space-y-5 rounded-sm bg-black/50 p-5 text-center md:flex md:w-1/2">
            <Heading1>Welcome to Cute Little Beastie!</Heading1>

            <Heading2>
              Discover adorable cartoon characters and find your favorite animated beastie.
            </Heading2>
          </div>
        </div>

        <div className="relative flex w-full flex-col justify-center md:w-1/3">
          {beasties[0]?.BeastiesImages[0]?.imageUrl && (
            <Image
              className="absolute"
              src={beasties[0].BeastiesImages[0].imageUrl}
              alt="Beastie background"
              fill
              style={{ objectFit: "cover", objectPosition: "center", opacity: 0.25 }}
              priority={true}
              sizes="
                (min-width: 768px) 33vw,
                100vw
              "
            />
          )}

          <div className="relative flex flex-col items-center justify-center space-y-4 p-10 md:p-2">
            {/* Display the same text as above on mobile */}
            <div className="flex flex-col space-y-4 md:hidden">
              <Heading1>Welcome to Cute Little Beastie!</Heading1>

              <Heading2>
                Discover adorable cartoon characters and find your favorite animated beastie.
              </Heading2>
            </div>

            <Heading3>Meet our beasties!</Heading3>

            <Paragraph className="text-theme-text-primary/90 m-0 mb-4 drop-shadow">
              Find your favorite animated beastie to enjoy and share.
            </Paragraph>

            <div className="mt-2 flex w-1/2 flex-col gap-3">
              <Button
                asChild
                className="border-theme-text-primary text-theme-text-primary w-full border-1"
              >
                <Link href="/explore">Start exploring!</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <HomeBeastiesListing beasties={beasties} />
    </main>
  )
}
