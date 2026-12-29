import { AppHeader } from "@/components/ui/app-header"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Brand, contentId, type PhotoName } from "./app-shell"
import { CoverKicker, CoverPhoto, coverPlane, coverScreen, coverTitle } from "./page-parts"

const navigation = [
  { label: "Colección", href: "#coleccion" },
  { label: "Taller", href: "#taller" },
  { label: "Visítanos", href: "#visitanos" },
]

const photos: { name: PhotoName; alt: string }[] = [
  { name: "pendant", alt: "Lámpara colgante de color teja" },
  { name: "chair", alt: "Silla naranja contra una pared blanca" },
  { name: "mandarin", alt: "Mandarina con hojas sobre blanco" },
]

/** Plantilla de portada con galería: título, una acción y tres fotos a sangre. */
export default function GalleryHeroTemplate() {
  return (
    <div className={cn(coverScreen, "bg-background text-foreground")}>
      <AppHeader brand={<Brand />} contentId={contentId} navigation={navigation} actions={<Button asChild variant="ghost" size="sm"><a href="?t=login">Entrar</a></Button>} />
      <main id={contentId} tabIndex={-1} className="flex flex-1 flex-col outline-none">
        <div className={cn(coverPlane, "grid items-end gap-6 lg:grid-cols-12 lg:gap-8")}>
          <div className="flex flex-col gap-4 lg:col-span-8">
            <CoverKicker>Colección de invierno</CoverKicker>
            <h1 className={coverTitle}>Pocas cosas, bien elegidas</h1>
          </div>
          <div className="flex flex-col items-start gap-4 lg:col-span-4">
            <p className="text-lg text-pretty">Doce piezas de talleres pequeños para este invierno.</p>
            <Button asChild size="lg"><a href="?t=product-gallery">Ver la colección</a></Button>
            <p className="text-xs text-muted-foreground">Datos de ejemplo.</p>
          </div>
        </div>
        {/* En estrecho, una grande y dos debajo. */}
        <ul className="grid flex-1 grid-cols-2 md:grid-cols-3">
          {photos.map((p, i) => (
            <li key={p.name} className={cn("flex flex-col", i === 0 && "col-span-2 md:col-span-1")}>
              <CoverPhoto name={p.name} ratio={3 / 4} alt={p.alt} focus={p.name === "pendant" ? [0.78, 0.55] : undefined} className="flex-1" />
            </li>
          ))}
        </ul>
      </main>
    </div>
  )
}
