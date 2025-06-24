/**
 * Next.js Core.
 */
import { forwardRef } from "react"
/**
 * Utils.
 */
import { cn } from "@/lib/utils/shadcn/utils"
/**
 * Custom H1 component.
 *
 * @param {React.HTMLAttributes<HTMLHeadingElement>} props - The props for the H1 element.
 * @param {string} [props.className] - Additional class names to apply to the H1 element.
 * @param {React.ReactNode} props.children - The content to be displayed inside the H1 element.
 * @param {React.Ref<HTMLHeadingElement>} ref - The ref to be forwarded to the H1 element.
 *
 * @returns {JSX.Element} The rendered H1 element.
 */
const Heading1 = forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, children, ...props }, ref) => (
    <h1
      ref={ref}
      className={cn(
        "scroll-m-20 text-center text-sm font-extrabold tracking-tight text-balance lg:text-xl xl:text-4xl",
        className,
      )}
      {...props}
    >
      {children}
    </h1>
  ),
)

Heading1.displayName = "Heading1"

export default Heading1
