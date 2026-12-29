import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { contentId, Photo, type PhotoName } from "./app-shell"
import { SiteHeader } from "./page-parts"

const photos: { name: PhotoName; alt: string }[] = [
  { name: "pendant", alt: "Lámpara colgante de color teja" },
  { name: "chair", alt: "Silla naranja contra una pared blanca" },
  { name: "mandarin", alt: "Mandarina con hojas sobre blanco" },
]

/** Plantilla de portada con galería: mensaje centrado, dos acciones y tres fotos. */
export default function GalleryHeroTemplate() {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <SiteHeader />
      <main id={contentId} className="mx-auto flex w-full max-w-6xl flex-col gap-12 p-4 md:p-8">
        <div className="mx-auto flex max-w-prose flex-col items-center gap-6 pt-4 text-center md:pt-8">
          <div className="flex flex-col gap-2">
            <h1 className="text-4xl font-bold text-balance">Pocas cosas, bien elegidas</h1>
            <p className="text-base text-pretty text-muted-foreground">Objetos para casa de talleres pequeños, para usar a diario durante años.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            <Button asChild><a href="?t=product-gallery">Ver la colección</a></Button>
            <Button asChild variant="secondary"><a href="?t=mixed-gallery">Conocer el taller</a></Button>
          </div>
        </div>
        {/* En móvil, una grande y dos a su lado, para que las tres se vean sin desplazar mucho. */}
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-8">
          {photos.map((p, i) => (
            <li key={p.name} className={cn("overflow-hidden rounded-lg", i === 0 && "col-span-2 md:col-span-1")}>
              <AspectRatio ratio={3 / 4}><Photo name={p.name} ratio={3 / 4} alt={p.alt} focus={p.name === "pendant" ? [0.78, 0.55] : undefined} zoom={1} /></AspectRatio>
            </li>
          ))}
        </ul>
      </main>
    </div>
  )
}
