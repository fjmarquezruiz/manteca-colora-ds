import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"
import { cn } from "@/lib/utils"

const cardVariants = cva(
  "flex flex-col rounded-xl border bg-card text-card-foreground outline-none [&:is(a,button)]:hover:bg-layer-02 focus-visible:ring-2 focus-visible:ring-ring",
  {
    variants: { variant: { outline: "", elevated: "shadow-md" }, size: { sm: "gap-3 p-4", md: "gap-4 p-6" } },
    defaultVariants: { variant: "outline", size: "md" },
  }
)

/** Agrupa contenido. Con `asChild` sobre un enlace, toda la tarjeta es pulsable. */
export function Card({ className, variant, size, asChild, ...props }: React.ComponentProps<"div"> & VariantProps<typeof cardVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "div"
  return <Comp data-slot="card" data-size={size ?? "md"} className={cn("group/card", cardVariants({ variant, size }), className)} {...props} />
}
export function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("flex flex-col gap-1", className)} {...props} />
}
export function CardTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return <h3 className={cn("text-lg font-bold group-data-[size=sm]/card:text-base", className)} {...props} />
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
