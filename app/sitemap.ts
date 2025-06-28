/**
 * Next.js core.
 */
import { MetadataRoute } from "next"
/**
 * Constants.
 */
import { SITE_BASE_URL } from "@/lib/constants/environment"
/**
 * Database.
 */
import { db } from "@/lib/database/db"
import { Beasties, BeastiesImages } from "@/lib/database/schema"
import { eq, and, desc } from "drizzle-orm"
/**
 * Serve the sitemap.xml file.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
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
        eq(BeastiesImages.type, "landscape"),
        eq(BeastiesImages.primaryImage, 1),
        eq(BeastiesImages.beastieId, Beasties.id),
      ),
    )
    .orderBy(desc(Beasties.id))

  const sitemap: MetadataRoute.Sitemap = [
    {
      url: `${SITE_BASE_URL}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_BASE_URL}/explore`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...beasties.map((beastie) => ({
      url: `${SITE_BASE_URL}/beastie/${beastie.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
      videos: [
        {
          title: `${beastie.fullName} | Cute little beastie`,
          description: beastie.description,
          thumbnail_loc: beastie.imageUrl,
          family_friendly: "yes" as const,
        },
      ],
    })),
    {
      url: `${SITE_BASE_URL}/services`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${SITE_BASE_URL}/support-us`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${SITE_BASE_URL}/privacy-policy`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ]

  return sitemap
}
