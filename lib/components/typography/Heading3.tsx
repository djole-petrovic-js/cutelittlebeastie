/**
 * Next.js Core.
 */
import { forwardRef } from "react"
/**
 * Utils.
 */
import { cn } from "@/lib/utils/shadcn/utils"
/**
 * Custom H3 component.
 *
 * @param {React.HTMLAttributes<HTMLHeadingElement>} props - The props for the H1 element.
 * @param {string} [props.className] - Additional class names to apply to the H1 element.
 * @param {React.ReactNode} props.children - The content to be displayed inside the H1 element.
 * @param {React.Ref<HTMLHeadingElement>} ref - The ref to be forwarded to the H1 element.
 *
 * @returns {JSX.Element} The rendered H1 element.
 */
const Heading3 = forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, children, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn(
        "scroll-m-20 text-sm font-semibold tracking-tight lg:text-xl xl:text-2xl",
        className,
      )}
      {...props}
    >
      {children}
    </h3>
  ),
)

Heading3.displayName = "Heading3"

export default Heading3
