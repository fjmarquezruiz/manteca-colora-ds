import * as React from "react"
import useEmblaCarousel from "embla-carousel-react"
import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react"
import { cn } from "@/lib/utils"
import { Button } from "./button"

/**
 * Carrusel (Embla), una diapositiva por vista, sin avance automático.
 * Cada hijo es una diapositiva. Las que no se ven quedan `inert`.
 */
export function Carousel({ className, children, "aria-label": label, ...props }: React.ComponentProps<"section"> & { "aria-label": string }) {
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
        <Button variant="ghost" size="icon-sm" aria-label="Anterior" aria-disabled={index === 0} className="aria-disabled:text-ghost-foreground-disabled aria-disabled:hover:bg-transparent" onClick={() => go(-1)}>
          <IconArrowLeft aria-hidden />
        </Button>
        <p aria-live="polite" className="text-sm text-foreground-subtle">
          {index + 1} de {slides.length}
        </p>
        <Button variant="ghost" size="icon-sm" aria-label="Siguiente" aria-disabled={index === slides.length - 1} className="aria-disabled:text-ghost-foreground-disabled aria-disabled:hover:bg-transparent" onClick={() => go(1)}>
          <IconArrowRight aria-hidden />
        </Button>
      </div>
    </section>
  )
}
