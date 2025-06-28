"use client"
/**
 * Next.js Core.
 */
import Link from "next/link"
import Image from "next/image"
import { useCallback, useEffect, useState } from "react"
import { MenuIcon, X } from "lucide-react"
/**
 * Components.
 */
import Heading2 from "@/lib/components/typography/Heading2"
/**
 * Images.
 */
import LogoImage from "@/public/images/logo.png"
/**
 * Mobile menu for the clients.
 */
export default function MobileNavigation() {
  const [showMenu, setShowMenu] = useState<boolean>(false)
  /**
   * Close the mobile menu when clicking outside of it.
   */
  const handleClickOutside = useCallback((event: MouseEvent) => {
    const targetElement = event.target as Element

    if (!targetElement.closest("#mobile-menu")) {
      setShowMenu(false)
    }
  }, [])
  /**
   * Prevent page scrolling if the mobile menu is showing.
   */
  useEffect(() => {
    document.body.style.overflow = showMenu ? "hidden" : "auto"
  }, [showMenu])
  /**
   * Add the event listener for the mobile menu.
   */
  useEffect(() => {
    if (showMenu) {
      document.addEventListener("click", handleClickOutside)
    }

    return () => {
      document.removeEventListener("click", handleClickOutside)
    }
  }, [showMenu, handleClickOutside])

  return (
    <>
      <div
        id="mobile-menu"
        className={`${showMenu ? "border-l-primary w-5/6 border-l-2" : "w-0"} from-theme-gradient-blue-darker to-theme-gradient-blue-lighter fixed top-0 right-0 z-10 h-screen space-y-5 overflow-hidden bg-gradient-to-r transition-all duration-300 ease-in-out`}
      >
        <div className="mt-5 mr-4 flex justify-end text-right">
          <X onClick={() => setShowMenu(false)} className="h-10 w-10" />
        </div>

        <nav className="flex flex-col space-y-5 text-center whitespace-nowrap">
          <div className="border-b-primary border-t-primary flex flex-col items-center justify-center gap-2 border-t-2 border-b-2">
            <Link
              onClick={() => setShowMenu(false)}
              href="/"
              className="mb-2 flex flex-col items-center gap-2 text-xl font-medium"
            >
              <Image
                className="max-w-[75px] rounded-sm"
                src={LogoImage}
                priority={true}
                alt="Cute little beastie logo"
                sizes="75px"
              />
              <Heading2>Cute little beastie</Heading2>
            </Link>
          </div>

          <div className="mt-5 flex flex-col items-center justify-center px-5">
            <Link
              onClick={() => setShowMenu(false)}
              href="/"
              className="mb-2 flex items-center gap-2 text-xl font-medium"
            >
              Home
            </Link>

            <Link
              onClick={() => setShowMenu(false)}
              href="/explore"
              className="mb-2 flex items-center gap-2 text-xl font-medium"
            >
              Explore Beasties
            </Link>

            <Link
              onClick={() => setShowMenu(false)}
              href="/services"
              className="mb-2 flex items-center gap-2 text-xl font-medium"
            >
              Services
            </Link>

            <Link
              onClick={() => setShowMenu(false)}
              href="/support-us"
              className="mb-2 flex items-center gap-2 text-xl font-medium"
            >
              Support Us
            </Link>
          </div>
        </nav>
      </div>

      <div className="block md:hidden">
        <MenuIcon onClick={() => setShowMenu(true)} className="h-8 w-8" />
      </div>
    </>
  )
}
