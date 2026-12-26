import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

export const skeletonVariants = cva("block animate-pulse bg-layer-04 motion-reduce:animate-none", {
  variants: {
    /** Forma: texto, círculo o bloque. */
    variant: { text: "w-full rounded-sm", circle: "shrink-0 rounded-full", block: "w-full rounded-lg" },
    /** Tamaño de la forma. */
    size: { sm: "", md: "", lg: "" },
  },
  compoundVariants: [
    { variant: "text", size: "sm", class: "h-3" },
    { variant: "text", size: "md", class: "h-4" },
    { variant: "text", size: "lg", class: "h-6" },
    { variant: "circle", size: "sm", class: "size-8" },
    { variant: "circle", size: "md", class: "size-10" },
    { variant: "circle", size: "lg", class: "size-12" },
    { variant: "block", size: "sm", class: "h-16" },
    { variant: "block", size: "md", class: "h-24" },
    { variant: "block", size: "lg", class: "h-32" },
  ],
  defaultVariants: { variant: "text", size: "md" },
})

/** Marcador de carga. Envuélvelo en un contenedor con `aria-busy` y un texto «Cargando». */
export function Skeleton({ className, variant, size, ...props }: React.ComponentProps<"span"> & VariantProps<typeof skeletonVariants>) {
  return <span aria-hidden data-slot="skeleton" className={cn(skeletonVariants({ variant, size }), className)} {...props} />
}
