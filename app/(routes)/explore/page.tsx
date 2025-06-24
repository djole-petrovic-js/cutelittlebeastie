/**
 * Next.js Core.
 */
import Image from "next/image"
import type { Metadata } from "next"
import Link from "next/link"
/**
 * Environment.
 */
import { SITE_BASE_URL } from "@/lib/constants/environment"
/**
 * Database.
 */
import { db } from "@/lib/database/db"
import { Beasties, BeastiesImages } from "@/lib/database/schema"
import { and, desc, eq } from "drizzle-orm"
/**
 * Components.
 */
import { Button } from "@/lib/components/shadcn/ui/button"
import Heading1 from "@/lib/components/typography/Heading1"
import Heading2 from "@/lib/components/typography/Heading2"
import Paragraph from "@/lib/components/typography/Paragraph"
/**
 * Utils.
 */
import getImageMetadata from "@/lib/utils/images/getImageMetadata"
/**
 * Page metadata.
 */
export const metadata: Metadata = {
  title: "Explore | Cute little beastie",
  description:
    "Discover and explore unique, cute cartoon beasties! Browse our collection, find your favorite character, and enjoy digital cartoons and stories.",
  keywords: "cute little beastie, explore beasties, digital cartoons, find favorite beastie",
  alternates: {
    canonical: `${SITE_BASE_URL}/explore`,
  },
}
/**
 * Display all available beasties.
 * For now display them all, without pagination or anything.
 */
export default async function Browse() {
  const beasties = await db
    .select({
      fullName: Beasties.fullName,
      description: Beasties.description,
      slug: Beasties.slug,
      imageUrl: BeastiesImages.imageUrl,
    })
    .from(Beasties)
    .innerJoin(
      BeastiesImages,
      and(
        eq(BeastiesImages.type, "portrait"),
        eq(BeastiesImages.primaryImage, 1),
        eq(BeastiesImages.beastieId, Beasties.id),
      ),
    )
    .orderBy(desc(Beasties.createdAt))

  return (
    <main className="from-theme-gradient-blue-lighter via-theme-gradient-blue-darker to-theme-gradient-blue-lighter bg-gradient-to-r">
      <div className="bg-theme-gradient-blue-darker p-5 text-center">
        <Heading1>Cute little beasties for you to explore!</Heading1>
      </div>

      <div className="grid grid-cols-2 gap-4 p-4 md:grid-cols-3 lg:grid-cols-4">
        {beasties.map(async (beastie, index) => {
          const imageMetadata = await getImageMetadata(beastie.imageUrl)

          return (
            <Link
              key={beastie.slug}
              href={`/beastie/${beastie.slug}`}
              className="relative overflow-hidden"
            >
              <Image
                className="rounded-lg transition-transform duration-300 ease-in-out hover:scale-105"
                src={imageMetadata.imageFullUrl}
                alt={beastie.fullName}
                width={imageMetadata.dimensions.width}
                height={imageMetadata.dimensions.height}
                priority={index < 4} // Prioritize the first 4 images for better performance
                placeholder="blur"
                blurDataURL={imageMetadata.blurDataURL}
                sizes="
                  (min-width: 1024px) 25vw
                  (min-width: 768px) 33vw,
                  50vw,
                "
              />

              <div className="absolute top-0 w-full py-5 text-center">
                <Heading2 className="mx-4 rounded-sm bg-black/50 py-2">{beastie.fullName}</Heading2>
              </div>

              <div className="absolute bottom-0 flex w-full flex-col justify-between py-5">
                <div className="flex flex-1 items-end justify-center">
                  <div className="flex w-5/6 flex-col space-y-2">
                    <div className="rounded-sm bg-black/50">
                      <Paragraph className="hidden p-1 opacity-75 md:line-clamp-2 lg:line-clamp-3">
                        {beastie.description}
                      </Paragraph>
                    </div>

                    <Button className="w-full cursor-pointer">Find out more!</Button>
                  </div>
                </div>
              </div>
            </Link>
          )
        })}
      </div>
    </main>
  )
}
