import { AppHeader } from "@/components/ui/app-header"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Brand, contentId, Photo } from "./app-shell"
import { alignedHeader, ContentSlot } from "./page-parts"

const navigation = [
  { label: "Colección", href: "#coleccion" },
  { label: "Taller", href: "#taller" },
  { label: "Visítanos", href: "#visitanos" },
]

/** Plantilla de cabecera con foto de fondo: el mensaje va en un panel opaco, legible sobre cualquier foto. */
export default function HeaderHeroPhotoTemplate() {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <AppHeader className={alignedHeader} brand={<Brand />} contentId={contentId} navigation={navigation} actions={<Button asChild variant="ghost" size="sm"><a href="?t=login">Entrar</a></Button>} />
      <section aria-labelledby="portada" className="relative border-b">
        {/* En estrecho la foto va arriba y el panel la pisa; desde md llena el fondo. */}
        <div className="h-72 md:absolute md:inset-0 md:h-auto">
          <Photo name="pendant" ratio={16 / 9} width={2400} className="object-[75%_90%]" />
        </div>
        <div className="relative mx-auto w-full max-w-6xl p-4 md:px-8 md:py-24">
          <Card className="-mt-16 items-start gap-6 md:mt-0 md:max-w-md">
            <div className="flex flex-col gap-2">
              <h1 id="portada" className="text-4xl font-bold text-balance">Luz cálida para las tardes largas</h1>
              <p className="text-base text-pretty text-muted-foreground">Lámparas tejidas a mano, una a una. Envío gratis en la península.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button asChild><a href="?t=product-gallery">Ver lámparas</a></Button>
              <Button asChild variant="secondary"><a href="?t=mixed-gallery">Conocer el taller</a></Button>
            </div>
          </Card>
        </div>
      </section>
      <ContentSlot title="Catálogo" />
    </div>
  )
}
