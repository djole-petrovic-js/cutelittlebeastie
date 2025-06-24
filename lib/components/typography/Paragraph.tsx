/**
 * Next.js Core.
 */
import { forwardRef } from "react"
/**
 * Utils.
 */
import { cn } from "@/lib/utils/shadcn/utils"
/**
 * Custom paragraph component.
 *
 * @param {Object} props - The properties passed to the component.
 * @param {string} [props.className] - Additional class names to apply to the paragraph element.
 * @param {React.ReactNode} props.children - The content to be rendered inside the paragraph element.
 * @param {React.Ref<HTMLParagraphElement>} ref - The ref to be forwarded to the paragraph element.
 *
 * @returns {JSX.Element} The rendered paragraph element.
 */
const Paragraph = forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, children, ...props }, ref) => (
    <p ref={ref} className={cn("text-sm lg:text-sm xl:text-lg", className)} {...props}>
      {children}
    </p>
  ),
)

Paragraph.displayName = "Paragraph"

export default Paragraph
