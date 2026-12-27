import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"
import { cn } from "@/lib/utils"

const cardVariants = cva(
  "flex flex-col rounded-xl border bg-card text-card-foreground outline-none [&:is(a,button)]:hover:bg-layer-02 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  {
    variants: {
      /** Espaciado interior. */
      size: { sm: "gap-3 p-4", md: "gap-4 p-6" },
    },
    defaultVariants: { size: "md" },
  }
)

/** Agrupa contenido. Con `asChild` sobre un enlace, toda la tarjeta es pulsable. */
export function Card({ className, size, asChild, ...props }: React.ComponentProps<"div"> & VariantProps<typeof cardVariants> & {
  /** Aplica el estilo al hijo; sobre un enlace, toda la tarjeta es pulsable. */
  asChild?: boolean
}) {
  const Comp = asChild ? Slot.Root : "div"
  return <Comp data-slot="card" data-size={size ?? "md"} className={cn("group/card", cardVariants({ size }), className)} {...props} />
}
export function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("flex flex-col gap-1", className)} {...props} />
}
export function CardTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return <h3 className={cn("text-base font-bold group-data-[size=sm]/card:text-sm", className)} {...props} />
}
export function CardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p className={cn("text-sm text-foreground-subtle", className)} {...props} />
}
export function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("text-sm", className)} {...props} />
}
export function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("flex gap-2", className)} {...props} />
}
