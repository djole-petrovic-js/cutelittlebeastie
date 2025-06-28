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
import { desc } from "drizzle-orm"
/**
 * Components.
 */
import Heading3 from "@/lib/components/typography/Heading3"
import Paragraph from "@/lib/components/typography/Paragraph"
import { Separator } from "@/lib/components/shadcn/ui/separator"
/**
 * Images.
 */
import LogoImage from "@/public/images/logo.png"
/**
 * Footer component.
 */
export default async function Footer() {
  const beasties = await db
    .select({
      fullName: Beasties.fullName,
      slug: Beasties.slug,
    })
    .from(Beasties)
    .limit(6)
    .orderBy(desc(Beasties.id))

  return (
    <footer className="bg-theme-gradient-blue-darker py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="text-center md:text-left">
            <div className="mb-4 flex items-center justify-center space-x-2 md:justify-start">
              <Image
                className="max-w-[50px] rounded-sm"
                src={LogoImage}
                alt="Cute little beastie logo"
                sizes="50px"
              />
              <Heading3>Cute little beastie!</Heading3>
            </div>

            <Paragraph>Beasties you will love!</Paragraph>
          </div>

          <div className="text-center md:text-left">
            <h4 className="mb-3 font-bold">Latest Beasties</h4>

            <ul className="space-y-2">
              {beasties.map((beastie) => (
                <li key={beastie.slug}>
                  <Link
                    href={`/beastie/${beastie.slug}`}
                    className="transition-colors hover:text-white"
                  >
                    <Paragraph>{beastie.fullName}</Paragraph>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-center md:text-left">
            <h4 className="mb-3 font-bold">Company</h4>

            <ul className="space-y-2">
              <li>
                <Link href="/services" className="transition-colors hover:text-white">
                  Services
                </Link>
              </li>

              <li>
                <Link href="/support-us" className="transition-colors hover:text-white">
                  Support Us
                </Link>
              </li>

              <li>
                <Link href="/privacy-policy" className="transition-colors hover:text-white">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="mt-8 pt-8 text-center">
          <Paragraph>© 2025 Cute little beastie. All rights reserved.</Paragraph>
        </div>
      </div>
    </footer>
  )
}
