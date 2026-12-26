import * as React from "react"
import { Group, Panel, Separator } from "react-resizable-panels"
import { cn } from "@/lib/utils"

/** Grupo de paneles redimensionables. `orientation`: horizontal (por defecto) o vertical. */
export function ResizablePanelGroup({ className, ...props }: React.ComponentProps<typeof Group>) {
  return <Group data-slot="resizable" className={cn("size-full", className)} {...props} />
}

/** Panel. `defaultSize`, `minSize` y `maxSize` en texto son porcentajes (`"30"`). */
export function ResizablePanel(props: React.ComponentProps<typeof Panel>) {
  return <Panel data-slot="resizable-panel" {...props} />
}

/** Separador entre paneles. Zona de agarre de 24 px y flechas para redimensionar. Necesita `aria-label`. */
export function ResizableHandle({ withHandle, className, ...props }: React.ComponentProps<typeof Separator> & {
  /** Muestra un tirador visible. */
  withHandle?: boolean
  "aria-label": string
}) {
  return (
    <Separator
      data-slot="resizable-handle"
      className={cn(
        "relative flex w-px items-center justify-center bg-border outline-none transition-colors duration-fast motion-reduce:transition-none",
        "after:absolute after:inset-y-0 after:left-1/2 after:w-6 after:-translate-x-1/2",
        "data-[separator=hover]:bg-field-border-hover data-[separator=active]:bg-field-border-pressed focus-visible:bg-ring focus-visible:ring-2 focus-visible:ring-ring",
        "aria-[orientation=horizontal]:h-px aria-[orientation=horizontal]:w-full aria-[orientation=horizontal]:after:inset-x-0 aria-[orientation=horizontal]:after:top-1/2 aria-[orientation=horizontal]:after:left-0 aria-[orientation=horizontal]:after:h-6 aria-[orientation=horizontal]:after:w-full aria-[orientation=horizontal]:after:translate-x-0 aria-[orientation=horizontal]:after:-translate-y-1/2",
        "[&[aria-orientation=horizontal]>div]:rotate-90",
        className
      )}
      {...props}
    >
      {withHandle && <div aria-hidden className="z-10 h-6 w-1.5 shrink-0 rounded-full bg-field-border-hover" />}
    </Separator>
  )
}
