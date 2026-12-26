import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

export const emptyVariants = cva("group/empty flex w-full flex-col items-center rounded-xl text-center", {
  variants: {
    /** `outline` añade un borde discontinuo. */
    variant: { default: "", outline: "border border-dashed" },
    /** Espaciado. */
    size: { sm: "gap-3 px-4 py-6", md: "gap-4 px-8 py-12" },
  },
  defaultVariants: { variant: "default", size: "md" },
})

/** Estado sin contenido. */
export function Empty({ className, variant, size, ...props }: React.ComponentProps<"div"> & VariantProps<typeof emptyVariants>) {
  return <div data-slot="empty" data-size={size ?? "md"} className={cn(emptyVariants({ variant, size }), className)} {...props} />
}
/** Icono decorativo en un círculo. */
export function EmptyMedia({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      aria-hidden
      data-slot="empty-media"
      className={cn("flex size-12 items-center justify-center rounded-full bg-muted group-data-[size=sm]/empty:size-10 [&>svg]:size-6 group-data-[size=sm]/empty:[&>svg]:size-5", className)}
      {...props}
    />
  )
}
export function EmptyHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="empty-header" className={cn("flex max-w-sm flex-col gap-1", className)} {...props} />
}
/** Título; cambia el nivel con `as`. */
export function EmptyTitle({ className, as: Tag = "h2", ...props }: React.ComponentProps<"h2"> & {
  /** Nivel del título según la página. */
  as?: "h2" | "h3" | "h4"
}) {
  return <Tag data-slot="empty-title" className={cn("text-lg font-bold group-data-[size=sm]/empty:text-base", className)} {...props} />
}
export function EmptyDescription({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="empty-description" className={cn("text-base text-muted-foreground group-data-[size=sm]/empty:text-sm", className)} {...props} />
}
export function EmptyContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="empty-content" className={cn("flex flex-wrap items-center justify-center gap-2", className)} {...props} />
}
