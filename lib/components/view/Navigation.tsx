/**
 * Next.js Core.
 */
import Link from "next/link"
import Image from "next/image"
/**
 * Components.
 */
import Paragraph from "@/lib/components/typography/Paragraph"
import MobileNavigation from "@/lib/components/view/MobileNavigation"

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/lib/components/shadcn/ui/navigation-menu"
/**
 * Images.
 */
import LogoImage from "@/public/images/logo.png"
/**
 * Top header navigation for all pages.
 */
export default function Navigation() {
  return (
    <>
      <div className="bg-theme-gradient-blue-darker flex w-full items-center justify-between gap-5 p-5 md:justify-start">
        <Link className="flex items-center gap-4 md:mr-15" href="/">
          <Image
            className="max-w-[75px] rounded-sm"
            src={LogoImage}
            priority={true}
            alt="Cute little beastie logo"
            sizes="75px"
          />

          <Paragraph>Cute little beastie</Paragraph>
        </Link>

        <NavigationMenu className="hidden w-full md:block">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link
                  className="hover:bg-theme-gradient-blue-lighter focus:bg-theme-gradient-blue-lighter focus:text-theme-text-primary hover:text-theme-text-primary hover:border-theme-text-primary border-theme-gradient-blue-darker block rounded-md border px-3 py-2 text-sm font-medium transition-colors outline-none select-none hover:border"
                  href="/explore"
                >
                  Explore Beasties
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link
                  className="hover:bg-theme-gradient-blue-lighter focus:bg-theme-gradient-blue-lighter focus:text-theme-text-primary hover:text-theme-text-primary hover:border-theme-text-primary border-theme-gradient-blue-darker block rounded-md border px-3 py-2 text-sm font-medium transition-colors outline-none select-none hover:border"
                  href="/support-us"
                >
                  Support Us
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        <MobileNavigation />
      </div>
    </>
  )
}
