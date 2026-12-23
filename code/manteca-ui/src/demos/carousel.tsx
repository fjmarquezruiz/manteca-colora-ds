import { Carousel } from "@/components/ui/carousel"

export default function Demo() {
  return (
    <Carousel aria-label="Novedades" className="w-[360px] max-w-full">
      {[1, 2, 3].map((n) => (
        <div key={n} className="flex h-48 flex-col items-center justify-center gap-2 rounded-lg border bg-layer-02">
          <p className="font-bold">Diapositiva {n}</p>
          <a href={`#d${n}`} className="rounded-sm text-link underline outline-none focus-visible:ring-2 focus-visible:ring-ring">Ver {n}</a>
        </div>
      ))}
    </Carousel>
  )
}
