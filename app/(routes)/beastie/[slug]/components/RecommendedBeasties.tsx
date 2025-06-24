/**
 * Next.js Core.
 */
import Image from "next/image"
import Link from "next/link"
/**
 * Database.
 */
import { db } from "@/lib/database/db"
import { Beasties } from "@/lib/database/schema"
import { count } from "drizzle-orm"
/**
 * Components.
 */
import Heading2 from "@/lib/components/typography/Heading2"
import Heading3 from "@/lib/components/typography/Heading3"
import { Button } from "@/lib/components/shadcn/ui/button"
import { PlayIcon } from "lucide-react"
/**
 * Props.
 */
type RecommendedBeastiesProps = {
  beastieId: number
}
/**
 * Fetch and display recommended beasties based on the current beastie's ID.
 *
 * It will try to find 4 related beasties:
 * - 2 with higher IDs
 * - 2 with lower IDs
 *
 * Cover situations where the ID is too high (take more lower IDs), and vice versa.
 */
export default async function RecommendedBeasties({ beastieId }: RecommendedBeastiesProps) {
  const minId = 1

  const [{ count: maxId }] = await db.select({ count: count() }).from(Beasties)

  if (!maxId) {
    return null
  }

  const relatedBeastieIds: number[] = []

  for (let i = beastieId + 1; i <= maxId && relatedBeastieIds.length < 2; i++) {
    relatedBeastieIds.push(i)
  }

  for (let i = beastieId - 1; i >= minId && relatedBeastieIds.length < 4; i--) {
    relatedBeastieIds.push(i)
  }

  for (let i = beastieId + 3; i <= maxId && relatedBeastieIds.length < 4; i++) {
    relatedBeastieIds.push(i)
  }

  for (let i = beastieId - 3; i >= minId && relatedBeastieIds.length < 4; i--) {
    relatedBeastieIds.push(i)
  }

  for (let i = minId; i <= maxId && relatedBeastieIds.length < 4; i++) {
    if (i !== beastieId && !relatedBeastieIds.includes(i)) {
      relatedBeastieIds.push(i)
    }
  }

  if (!relatedBeastieIds.length) {
    return null
  }

  const beasties = await db.query.Beasties.findMany({
    columns: {
      fullName: true,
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
    where: (Beasties, { inArray }) => inArray(Beasties.id, relatedBeastieIds),
    orderBy: (Beasties, { desc }) => desc(Beasties.id),
  })

  return (
    <>
      <div className="bg-theme-gradient-blue-darker space-y-5 p-5 text-center">
        <Heading2>You will also love these!</Heading2>
      </div>

      <div className="grid grid-cols-1 gap-4 px-4 py-8 text-center sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {beasties.map((beastie) => (
          <Link
            key={beastie.slug}
            href={`/beastie/${beastie.slug}`}
            className="group hover:border-primary relative aspect-video cursor-pointer overflow-hidden rounded-lg border-2 border-transparent transition-all duration-200"
          >
            <Image
              src={beastie.BeastiesImages[0].imageUrl}
              alt={beastie.fullName}
              className="transition-transform duration-200 group-hover:scale-105"
              width={1920}
              height={1080}
              sizes="
                (min-width: 1024px) 25vw,
                (min-width: 768px) 33vw,
                (min-width: 640px) 50vw,
                100vw
              "
            />

            <div className="absolute top-0 flex aspect-video w-full flex-col justify-between">
              <Heading3 className="bg-black/50">{beastie.fullName}</Heading3>

              <PlayIcon className="m-auto h-8 w-8 rounded-sm bg-black/50 p-1"></PlayIcon>

              <Button className="w-full cursor-pointer rounded-none bg-black/50">
                Find out more!
              </Button>
            </div>
          </Link>
        ))}
      </div>
    </>
  )
}
