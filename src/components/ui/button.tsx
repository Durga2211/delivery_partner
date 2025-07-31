import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold ring-offset-background transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 active:scale-95",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg hover:shadow-xl",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90 shadow-lg hover:shadow-xl",
        outline:
          "border-2 border-border bg-background hover:bg-accent hover:text-accent-foreground",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        success: "bg-success text-success-foreground hover:bg-success/90 shadow-lg hover:shadow-xl",
        warning: "bg-warning text-warning-foreground hover:bg-warning/90 shadow-lg hover:shadow-xl",
        online: "bg-online text-online-foreground hover:bg-online/90 shadow-lg hover:shadow-xl",
        offline: "bg-offline text-offline-foreground hover:bg-offline/80",
        mobile: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg hover:shadow-xl rounded-xl font-bold",
        food: "bg-food text-white hover:bg-food/90 shadow-lg hover:shadow-xl",
        grocery: "bg-grocery text-white hover:bg-grocery/90 shadow-lg hover:shadow-xl",
        pharmacy: "bg-pharmacy text-white hover:bg-pharmacy/90 shadow-lg hover:shadow-xl",
        courier: "bg-courier text-white hover:bg-courier/90 shadow-lg hover:shadow-xl",
        services: "bg-services text-white hover:bg-services/90 shadow-lg hover:shadow-xl",
      },
      size: {
        default: "h-11 px-6 py-3",
        sm: "h-9 rounded-md px-3",
        lg: "h-14 rounded-xl px-8 text-base font-bold",
        xl: "h-16 rounded-xl px-10 text-lg font-bold",
        icon: "h-11 w-11",
        mobile: "h-14 px-6 rounded-xl text-base font-bold min-w-[120px]",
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
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
