import { AppHeader } from "@/components/ui/app-header"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Button } from "@/components/ui/button"
import { Brand, contentId, Photo } from "./app-shell"
import { alignedHeader } from "./page-parts"

const navigation = [
  { label: "Colección", href: "#coleccion" },
  { label: "Taller", href: "#taller" },
  { label: "Visítanos", href: "#visitanos" },
]

/** Plantilla de cabecera con portada a dos columnas: mensaje y acciones junto a una foto. */
export default function HeaderHeroSplitTemplate() {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <AppHeader className={alignedHeader} brand={<Brand />} contentId={contentId} navigation={navigation} actions={<Button asChild variant="ghost" size="sm"><a href="?t=login">Entrar</a></Button>} />
      <main id={contentId} tabIndex={-1} className="mx-auto grid w-full max-w-6xl grid-cols-4 items-center gap-8 p-4 outline-none md:grid-cols-8 md:p-8 lg:grid-cols-12 lg:py-16">
        <div className="col-span-4 flex flex-col items-start gap-6 pt-4 md:col-span-8 lg:col-span-5 lg:pt-0">
          <div className="flex flex-col gap-2">
            <h1 className="text-4xl font-bold text-balance">Gres hecho a mano, para usar cada día</h1>
            <p className="max-w-prose text-base text-pretty text-muted-foreground">Piezas de un taller de Málaga, en tandas pequeñas y aptas para el lavavajillas.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild><a href="?t=product-gallery">Ver la colección</a></Button>
            <Button asChild variant="secondary"><a href="?t=mixed-gallery">Conocer el taller</a></Button>
          </div>
        </div>
        <div className="col-span-4 overflow-hidden rounded-2xl md:col-span-8 lg:col-span-7">
          <AspectRatio ratio={4 / 3}><Photo name="stand" focus={[0.55, 0.45]} alt="Naranjas sobre un soporte de cerámica blanco" /></AspectRatio>
        </div>
      </main>
    </div>
  )
}
