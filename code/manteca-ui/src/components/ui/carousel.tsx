"use client"

import * as React from "react"
import useEmblaCarousel from "embla-carousel-react"
import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react"
import { cn } from "@/lib/utils"
import { Button } from "./button"

/**
 * Carrusel (Embla), una diapositiva por vista, sin avance automático.
 * Cada hijo es una diapositiva. Las que no se ven quedan `inert`.
 *
 * @param indicator `counter` muestra «1 de 3»; `bullets`, un botón por diapositiva (7 o menos).
 * @param arrows Botones anterior y siguiente. Quítalos solo con `bullets`.
 */
export function Carousel({ className, children, "aria-label": label, indicator = "counter", arrows = true, ...props }: React.ComponentProps<"section"> & {
  "aria-label": string
  /** Cómo se muestra la posición: contador o puntos. */
  indicator?: "counter" | "bullets"
  /** Botones de anterior y siguiente. */
  arrows?: boolean
}) {
  const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  const [ref, api] = useEmblaCarousel({ duration: reduced ? 0 : 25 })
  const [index, setIndex] = React.useState(0)
  const slides = React.Children.toArray(children)

  React.useEffect(() => {
    if (!api) return
    const update = () => setIndex(api.selectedScrollSnap())
    update()
    api.on("select", update).on("reInit", update)
    return () => void api.off("select", update).off("reInit", update)
  }, [api])

  const go = (dir: -1 | 1) => (dir < 0 ? api?.scrollPrev() : api?.scrollNext())

  return (
    <section
      aria-roledescription="carrusel"
      aria-label={label}
      data-slot="carousel"
      className={cn("flex w-full flex-col items-center gap-3", className)}
      onKeyDown={(e) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return
        if ((e.target as HTMLElement).closest("input, textarea, select")) return
        e.preventDefault()
        go(e.key === "ArrowLeft" ? -1 : 1)
      }}
      {...props}
    >
      <div ref={ref} className="w-full overflow-hidden">
        <div className="flex">
          {slides.map((slide, i) => (
            <div key={i} role="group" aria-roledescription="diapositiva" aria-label={`${i + 1} de ${slides.length}`} inert={i !== index} className="min-w-0 shrink-0 grow-0 basis-full">
              {slide}
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-3">
        {/* aria-disabled en vez de disabled: el foco no se pierde al llegar al extremo */}
        {arrows && (
          <Button variant="ghost" size="icon-sm" aria-label="Anterior" aria-disabled={index === 0} className="aria-disabled:text-ghost-foreground-disabled aria-disabled:hover:bg-transparent" onClick={() => go(-1)}>
            <IconArrowLeft aria-hidden />
          </Button>
        )}
        {/* Con bullets el texto sigue presente, oculto, para anunciar la posición */}
        <p aria-live="polite" className={indicator === "bullets" ? "sr-only" : "text-sm text-foreground-subtle"}>
          {index + 1} de {slides.length}
        </p>
        {indicator === "bullets" && (
          <div className="flex flex-wrap justify-center">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Ir a la diapositiva ${i + 1}`}
                aria-current={i === index ? "step" : undefined}
                className="group flex size-6 items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:relative focus-visible:z-10"
                onClick={() => api?.scrollTo(i)}
              >
                <span aria-hidden className="h-2 w-2 rounded-full bg-input transition-all duration-fast group-hover:bg-field-border-hover group-aria-[current]:w-4 group-aria-[current]:bg-primary motion-reduce:transition-none" />
              </button>
            ))}
          </div>
        )}
        {arrows && (
          <Button variant="ghost" size="icon-sm" aria-label="Siguiente" aria-disabled={index === slides.length - 1} className="aria-disabled:text-ghost-foreground-disabled aria-disabled:hover:bg-transparent" onClick={() => go(1)}>
            <IconArrowRight aria-hidden />
          </Button>
        )}
      </div>
    </section>
  )
}
