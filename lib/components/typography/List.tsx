/**
 * Next.js Core.
 */
import { forwardRef } from "react"
/**
 * Utils.
 */
import { cn } from "@/lib/utils/shadcn/utils"
/**
 * Custom UL component.
 *
 * @component
 * @param {React.HTMLAttributes<HTMLUListElement>} props - The props for the unordered list element.
 * @param {string} [props.className] - Additional class names to apply to the list.
 * @param {React.ReactNode} props.children - The list items to be rendered inside the unordered list.
 * @param {React.Ref<HTMLUListElement>} ref - The ref to be forwarded to the unordered list element.
 *
 * @returns {JSX.Element} The rendered unordered list element.
 */
export const List = forwardRef<HTMLUListElement, React.HTMLAttributes<HTMLUListElement>>(
  ({ className, children, ...props }, ref) => (
    <ul
      ref={ref}
      className={cn("my-6 ml-6 list-disc text-sm lg:text-sm xl:text-lg [&>li]:mt-2", className)}
      {...props}
    >
      {children}
    </ul>
  ),
)

List.displayName = "List"
/**
 * Custom LI component.
 *
 * @param {React.HTMLAttributes<HTMLLIElement>} props - The props for the list item.
 * @param {string} [props.className] - Additional class names to apply to the list item.
 * @param {React.ReactNode} props.children - The content to be rendered inside the list item.
 * @param {React.Ref<HTMLLIElement>} ref - The ref to be forwarded to the list item.
 *
 * @returns {JSX.Element} The rendered list item component.
 */
export const ListItem = forwardRef<HTMLLIElement, React.HTMLAttributes<HTMLLIElement>>(
  ({ className, children, ...props }, ref) => (
    <li ref={ref} className={cn("", className)} {...props}>
      {children}
    </li>
  ),
)

ListItem.displayName = "ListItem"
