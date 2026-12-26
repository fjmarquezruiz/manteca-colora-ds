"use client"

import * as React from "react"
import { IconArrowDown } from "@tabler/icons-react"
import { cn } from "@/lib/utils"
import { Button } from "./button"
import { ScrollArea } from "./scroll-area"

/**
 * Lista de mensajes que sigue al final mientras llega contenido. Si la persona sube,
 * deja de seguir y muestra «Ir al final». `aria-label` nombra la conversación.
 */
export function MessageScroller({ className, children, variant, visibility, "aria-label": label, ...props }: React.ComponentProps<"div"> & Pick<React.ComponentProps<typeof ScrollArea>, "variant" | "visibility"> & { "aria-label": string }) {
  const viewport = React.useRef<HTMLDivElement>(null)
  const content = React.useRef<HTMLDivElement>(null)
  const following = React.useRef(true)
  const [atEnd, setAtEnd] = React.useState(true)

  /** Mientras dura el salto que pide el botón, el desplazamiento no cuenta como que la persona ha subido. */
  const jumping = React.useRef(false)

  /** Al llegar contenido va sin animación; desde el botón, con la del sistema. */
  const toEnd = (behavior: ScrollBehavior = "instant") => {
    const el = viewport.current
    el?.scrollTo({ top: el.scrollHeight, behavior })
  }
  const stopJump = () => { jumping.current = false }

  React.useLayoutEffect(() => {
    toEnd()
    const observer = new ResizeObserver(() => following.current && !jumping.current && toEnd())
    observer.observe(content.current!)
    observer.observe(viewport.current!)
    return () => observer.disconnect()
  }, [])

  return (
    <div data-slot="message-scroller" className={cn("relative flex min-h-0 w-full flex-col", className)} {...props}>
      {/* Radix envuelve el contenido en una tabla; en bloque, el texto largo no ensancha la lista. */}
      <ScrollArea
        aria-label={label}
        variant={variant}
        visibility={visibility}
        viewportRef={viewport}
        className="flex min-h-0 flex-1 flex-col rounded-[inherit]"
        viewportProps={{
          role: "log",
          className: "min-h-0 flex-1 overscroll-contain [&>div]:block!",
          onScroll: (e) => {
            const el = e.currentTarget
            const end = el.scrollHeight - el.scrollTop - el.clientHeight < 24
            if (jumping.current && !end) return
            jumping.current = false
            following.current = end
            setAtEnd(end)
          },
          onWheel: stopJump,
          onTouchStart: stopJump,
          onPointerDown: stopJump,
          onKeyDown: stopJump,
        }}
      >
        <div ref={content} className="p-4">{children}</div>
      </ScrollArea>
      {!atEnd && (
        <Button
          variant="secondary"
          size="icon-sm"
          aria-label="Ir al final"
          className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-background shadow-md"
          onClick={() => {
            following.current = true
            jumping.current = true
            // El foco, antes: si llega después, corta el deslizamiento.
            viewport.current?.focus({ preventScroll: true })
            toEnd("auto")
          }}
        >
          <IconArrowDown aria-hidden />
        </Button>
      )}
    </div>
  )
}
