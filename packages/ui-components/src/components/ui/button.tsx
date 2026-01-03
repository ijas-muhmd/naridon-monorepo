import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        // Polaris-like default: white background with border
        default: "bg-white !bg-white border border-gray-300 text-gray-900 hover:bg-gray-50",
        // Polaris primary: #303030 background with white text (matches inspect: variantPrimary)
        primary: "bg-[#303030] text-white hover:bg-[#202020]",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        // Polaris secondary: white background, gray border, black text (matches inspect: variantSecondary)
        secondary: "bg-white border border-[#D9D9D9] text-gray-900 hover:bg-gray-50",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        // Polaris default: 28px height, 6px vertical padding (py-1.5), 12px horizontal padding (px-3)
        default: "h-7 px-3 py-1.5 gap-2",
        sm: "h-9 rounded-md px-3 gap-2",
        // Polaris large: 32px height, padding 6px 12px 6px 6px (asymmetric for icon)
        lg: "h-8 py-1.5 pl-1.5 pr-3 gap-2",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
  icon?: React.ComponentType<{ className?: string }>
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, icon: Icon, children, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      >
        {Icon && <Icon className="w-4 h-4 shrink-0" />}
        {children}
      </Comp>
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
