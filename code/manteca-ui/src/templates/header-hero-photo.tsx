import { AppHeader } from "@/components/ui/app-header"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Brand, contentId } from "./app-shell"
import { ContentSlot, CoverKicker, CoverPhoto, coverPlane, coverScreen, coverTitle } from "./page-parts"

const navigation = [
  { label: "Colección", href: "#coleccion" },
  { label: "Taller", href: "#taller" },
  { label: "Visítanos", href: "#visitanos" },
]

/** Plantilla de portada con foto a sangre: la foto arriba y el mensaje debajo, nunca encima. */
export default function HeaderHeroPhotoTemplate() {
  return (
    <div className="bg-background text-foreground">
      <div className={coverScreen}>
        <AppHeader brand={<Brand />} contentId={contentId} navigation={navigation} actions={<Button asChild variant="ghost" size="sm"><a href="?t=login">Entrar</a></Button>} />
        <section aria-labelledby="portada" className="flex flex-1 flex-col border-b">
          <CoverPhoto name="pendant" ratio={16 / 9} className="flex-1" imgClassName="object-[78%_90%]" />
          <div className={cn(coverPlane, "grid items-end gap-6 lg:grid-cols-12 lg:gap-8")}>
            <div className="flex flex-col gap-4 lg:col-span-8">
              <CoverKicker>Iluminación</CoverKicker>
              <h1 id="portada" className={coverTitle}>Luz para las tardes largas</h1>
            </div>
            <div className="flex flex-col items-start gap-4 lg:col-span-4">
              <p className="text-lg text-pretty">Lámparas tejidas a mano, una a una.</p>
              <Button asChild size="lg"><a href="?t=product-gallery">Ver lámparas</a></Button>
              <p className="text-xs text-muted-foreground">Datos de ejemplo.</p>
            </div>
          </div>
        </section>
      </div>
      <ContentSlot title="Catálogo" />
    </div>
  )
}
