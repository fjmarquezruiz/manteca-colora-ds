import { Carousel } from "@/components/ui/carousel"

function Sample({ label, indicator, arrows }: { label: string; indicator?: "counter" | "bullets"; arrows?: boolean }) {
  return (
    <Carousel aria-label={label} indicator={indicator} arrows={arrows} className="w-[360px] max-w-full">
      {[1, 2, 3].map((n) => (
        <div key={n} className="flex h-48 flex-col items-center justify-center gap-2 rounded-lg border bg-layer-02">
          <p className="font-bold">Diapositiva {n}</p>
          <a href={`#${label}-${n}`} className="rounded-sm text-link underline outline-none focus-visible:ring-2 focus-visible:ring-ring">Ver {n}</a>
        </div>
      ))}
    </Carousel>
  )
}

export default function Demo() {
  return (
    <div className="flex w-full flex-col items-center gap-8">
      <Sample label="Novedades" />
      <Sample label="Destacados" indicator="bullets" />
      <Sample label="Galería" indicator="bullets" arrows={false} />
    </div>
  )
}
