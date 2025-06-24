/**
 * Next.js Core.
 */
import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
/**
 * Database.
 */
import { db } from "@/lib/database/db"
/**
 * Components.
 */
import Heading1 from "@/lib/components/typography/Heading1"
import Heading2 from "@/lib/components/typography/Heading2"
import Heading3 from "@/lib/components/typography/Heading3"
import { Button } from "@/lib/components/shadcn/ui/button"
/**
 * Page metadata.
 */
export const metadata: Metadata = {
  title: "Not Found | Cute little beastie",
  description:
    "Welcome to Cute Little Beastie! Sadly, we couldn't find the page you were looking for. But don't worry, here are some of our latest beasties you might enjoy.",
  keywords:
    "cute little beastie, digital cartoons, animated characters, fun cartoons, not found, 404, beasties recommendations",
}
/**
 * Show a friendly 404 page.
 *
 * Try to keep users engaged (Show latest videos characters etc etc...).
 */
export default async function NotFound() {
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
    orderBy: (Beasties, { desc }) => desc(Beasties.createdAt),
    limit: 6,
  })

  return (
    <main className="from-theme-gradient-blue-lighter via-theme-gradient-blue-darker to-theme-gradient-blue-lighter bg-gradient-to-r p-5">
      <div className="flex flex-col items-center justify-center space-y-5">
        <Heading1>Oops, we couldn&#39;t find that page!</Heading1>

        <Heading2>Not to worry, here are some of our latest beasties you might enjoy:</Heading2>

        <div className="mt-5 grid w-full grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {beasties.map((beastie, index) => (
            <Link
              key={beastie.slug}
              href={`/beastie/${beastie.slug}`}
              className="relative aspect-video overflow-hidden"
            >
              <Image
                className="rounded-lg object-cover transition-transform duration-300 ease-in-out hover:scale-105"
                src={beastie.BeastiesImages[0].imageUrl}
                alt={beastie.fullName}
                priority={index < 4}
                width={1920}
                height={1080}
                sizes="
                    (min-width: 1280px) 33vw,
                    (min-width: 768px) 50vw,
                    100vw
                  "
              />

              <div className="absolute top-0 flex aspect-video w-full flex-col justify-between">
                <Heading3 className="w-full bg-black/50 text-center">{beastie.fullName}</Heading3>

                <Button className="w-full cursor-pointer rounded-none bg-black/50">
                  Find out more!
                </Button>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}
