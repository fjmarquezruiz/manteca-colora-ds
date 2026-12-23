import * as React from "react"
import { AspectRatio as Primitive } from "radix-ui"

/** Mantiene la proporción del contenido. El hijo debe llenar la caja (`size-full object-cover`). */
export function AspectRatio(props: React.ComponentProps<typeof Primitive.Root>) {
  return <Primitive.Root data-slot="aspect-ratio" {...props} />
}
