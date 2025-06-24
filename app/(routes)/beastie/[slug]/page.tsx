/**
 * Next.js Core.
 */
import Image from "next/image"
import Link from "next/link"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { YoutubeIcon } from "lucide-react"
/**
 * Environment
 */
import { RUNTIME_ENV, SITE_BASE_URL } from "@/lib/constants/environment"
/**
 * Database.
 */
import { db } from "@/lib/database/db"
import { Beasties, BeastiesImages } from "@/lib/database/schema"
import { and, eq } from "drizzle-orm"
/**
 * Components.
 */
import BeastiesImageGallery from "@/app/(routes)/beastie/[slug]/components/BeastiesImageGallery"
import RecommendedBeasties from "@/app/(routes)/beastie/[slug]/components/RecommendedBeasties"
import ShareContent from "@/lib/components/view/ShareContent"
import Heading1 from "@/lib/components/typography/Heading1"
import Paragraph from "@/lib/components/typography/Paragraph"
import { Button } from "@/lib/components/shadcn/ui/button"
/**
 * Utils.
 */
import getImageMetadata from "@/lib/utils/images/getImageMetadata"
/**
 * Page metadata.
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params

  const beastie = await db.query.Beasties.findFirst({
    columns: {
      shortName: true,
      fullName: true,
      description: true,
    },
    where: (Beasties, { eq }) => eq(Beasties.slug, slug),
  })
  /**
   * 404 page will add metadata.
   */
  if (!beastie) {
    return {
      title: "",
      description: "",
      keywords: "",
    }
  }

  return {
    title: `${beastie.fullName} | Cute little beastie`,
    description: beastie.description.slice(0, 150) + "...",
    keywords: `cute little beastie, ${beastie.fullName}, beastie ${beastie.shortName}, digital cartoons, find favorite beastie`,
    alternates: {
      canonical: `${SITE_BASE_URL}/beastie/${slug}`,
    },
  }
}
/**
 * Pre-render every beastie's page at build time.
 *
 * It's better to be cached if possible. But, in case of adding a comment section or something dynamic,
 * just remove this function and it will be rendered on demand.
 */
export async function generateStaticParams() {
  const allAvailableBeasties = await db.query.Beasties.findMany({
    columns: {
      slug: true,
    },
    orderBy: (Beasties, { desc }) => desc(Beasties.id),
  })

  return allAvailableBeasties.map((beastie) => ({
    slug: beastie.slug,
  }))
}
/**
 * Props.
 */
type BeastiePageProps = {
  params: Promise<{
    slug: string
  }>
}
/**
 * Display a single beastie. (Videos, Images, etc.)
 */
export default async function Beastie({ params }: BeastiePageProps) {
  const { slug } = await params

  const beastie = await db
    .select({
      id: Beasties.id,
      shortName: Beasties.shortName,
      fullName: Beasties.fullName,
      description: Beasties.description,
      youtubeId: Beasties.youtubeId,
      imageUrl: BeastiesImages.imageUrl,
      primaryImage: BeastiesImages.primaryImage,
    })
    .from(Beasties)
    .innerJoin(
      BeastiesImages,
      and(eq(BeastiesImages.beastieId, Beasties.id), eq(BeastiesImages.type, "landscape")),
    )
    .where(eq(Beasties.slug, slug))

  if (!beastie.length) {
    notFound()
  }

  const beastieData = beastie[0]

  const beastieImages = beastie.map((image, index) => ({
    src: image.imageUrl,
    alt: `${image.shortName} image ${index + 1}`,
  }))

  const primaryImage = beastie.find((beastie) => beastie.primaryImage === 1)

  const primaryImageMetadata = await getImageMetadata(primaryImage!.imageUrl)

  return (
    <main className="from-theme-gradient-blue-lighter via-theme-gradient-blue-darker to-theme-gradient-blue-lighter bg-gradient-to-r">
      <div className="flex w-full flex-col gap-5 p-5 lg:flex-row">
        <div className="w-full lg:w-2/3">
          {/* Just in order not to spam the Youtube... */}
          {RUNTIME_ENV === "LIVE" ? (
            <iframe
              className="aspect-video rounded-xl"
              width="100%"
              src={`https://www.youtube.com/embed/${beastieData.youtubeId}`}
              title="YouTube video player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          ) : (
            <div className="aspect-video bg-black/50"></div>
          )}
        </div>

        <div className="relative flex w-full items-center justify-center lg:w-1/3">
          <div className="absolute inset-0 overflow-hidden rounded-xl">
            <Image
              className="object-cover object-center opacity-25"
              src={primaryImage!.imageUrl}
              alt="Beastie background"
              fill
              priority={true}
              placeholder="blur"
              blurDataURL={primaryImageMetadata.blurDataURL}
              sizes="
                (min-width: 1024px) 33vw,
                100vw
              "
            />
          </div>

          <div className="relative flex h-full flex-col justify-between space-y-10 p-6">
            <Heading1 className="">Meet {beastieData.fullName}!</Heading1>

            <Paragraph className="mb-4 text-white/90 drop-shadow">
              {beastieData.description}
            </Paragraph>

            <div className="flex flex-col gap-3">
              <Button asChild>
                <Link
                  href={`https://www.youtube.com/watch?v=${beastieData.youtubeId}`}
                  target="_blank"
                  className="flex items-center gap-2"
                >
                  <YoutubeIcon className="h-4 w-4" />
                  Watch on YouTube
                </Link>
              </Button>

              <ShareContent youtubeId={beastieData.youtubeId} />
            </div>
          </div>
        </div>
      </div>

      <RecommendedBeasties beastieId={beastieData.id} />

      <BeastiesImageGallery beastieShortName={beastieData.shortName} images={beastieImages} />
    </main>
  )
}
