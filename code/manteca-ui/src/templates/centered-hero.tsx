import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Button } from "@/components/ui/button"
import { contentId, Photo } from "./app-shell"
import { SiteHeader } from "./page-parts"

/** Plantilla de portada centrada: mensaje, dos acciones y una sola foto grande. */
export default function CenteredHeroTemplate() {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <SiteHeader />
      <main id={contentId} className="mx-auto flex w-full max-w-5xl flex-col gap-12 p-4 md:p-8">
        <div className="mx-auto flex max-w-prose flex-col items-center gap-6 pt-4 text-center md:pt-12">
          <div className="flex flex-col gap-2">
            <h1 className="text-4xl font-bold text-balance">Tu taller, abierto todo el día</h1>
            <p className="text-base text-pretty text-muted-foreground">Monta tu tienda en una tarde. Tú haces las piezas; del cobro y los envíos nos ocupamos nosotros.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            <Button asChild><a href="?t=form-wizard">Crear mi tienda</a></Button>
            <Button asChild variant="secondary"><a href="?t=documentation">Cómo funciona</a></Button>
          </div>
        </div>
        <div className="overflow-hidden rounded-2xl">
          <AspectRatio ratio={16 / 9}><Photo name="chair" ratio={16 / 9} focus={[0.6, 0.55]} alt="Silla naranja contra una pared blanca" /></AspectRatio>
        </div>
      </main>
    </div>
  )
}
