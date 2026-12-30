import { AppHeader } from "@/components/ui/app-header"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Brand, contentId } from "./app-shell"
import { CoverKicker, CoverPhoto, coverPlane, coverScreen, coverTitle } from "./page-parts"

const navigation = [
  { label: "Colección", href: "#coleccion" },
  { label: "Taller", href: "#taller" },
  { label: "Visítanos", href: "#visitanos" },
]

/** Plantilla de portada a dos columnas: una pieza, su título y una acción junto a una foto a sangre. */
export default function HeaderHeroSplitTemplate() {
  return (
    <div className={cn(coverScreen, "bg-background text-foreground")}>
      <AppHeader brand={<Brand />} contentId={contentId} navigation={navigation} actions={<Button asChild variant="ghost" size="sm"><a href="?t=login">Entrar</a></Button>} />
      {/* En estrecho la foto va arriba; desde 1024 px, a la derecha. */}
      <main id={contentId} tabIndex={-1} className="flex flex-1 flex-col outline-none lg:grid lg:grid-cols-2">
        <div className={cn(coverPlane, "order-2 flex flex-col justify-between gap-8 lg:order-none")}>
          <CoverKicker>Pieza del mes</CoverKicker>
          <div className="flex flex-col items-start gap-6">
            <h1 className={coverTitle}>Gres para cada día</h1>
            <p className="max-w-prose text-lg text-pretty">Torneado y esmaltado a mano en Málaga.</p>
            <Button asChild size="lg"><a href="?t=product-detail">Comprar por 48 €</a></Button>
            <p className="text-xs text-muted-foreground">Datos de ejemplo.</p>
          </div>
        </div>
        <CoverPhoto name="stand" ratio={4 / 5} focus={[0.55, 0.45]} alt="Naranjas sobre un soporte de cerámica blanco" className="order-1 flex-1 lg:order-none" />
      </main>
    </div>
  )
}
