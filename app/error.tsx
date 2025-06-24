"use client"
/**
 * Components.
 */
import { Button } from "@/lib/components/shadcn/ui/button"
import Paragraph from "@/lib/components/typography/Paragraph"
import Heading1 from "@/lib/components/typography/Heading1"
/**
 * Props
 */
type ErrorProps = {
  reset: () => void
}
/**
 * Show a friendly Error page.
 */
export default function Error({ reset }: ErrorProps) {
  return (
    <main className="from-theme-gradient-blue-lighter via-theme-gradient-blue-darker to-theme-gradient-blue-lighter bg-gradient-to-r p-5">
      <div className="flex h-96 flex-col items-center justify-center space-y-6">
        <Heading1>Oops, something went wrong!</Heading1>

        <Button className="border-theme-text-primary border" onClick={() => reset()}>
          Try again
        </Button>

        <Paragraph>If the problem persists, please let us know.</Paragraph>
      </div>
    </main>
  )
}
