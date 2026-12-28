import { AppHeader } from "@/components/ui/app-header"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Avatar, AvatarFallback, AvatarGroup } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Brand, contentId, Photo } from "./app-shell"
import { alignedHeader } from "./page-parts"

const navigation = [
  { label: "Producto", href: "#producto" },
  { label: "Precios", href: "#precios" },
  { label: "Ayuda", href: "#ayuda" },
]

/** Plantilla de cabecera con opinión: mensaje y acciones, la voz de un cliente y una foto. */
export default function HeaderHeroTestimonialTemplate() {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <AppHeader className={alignedHeader} brand={<Brand />} contentId={contentId} navigation={navigation} actions={<Button asChild variant="ghost" size="sm"><a href="?t=login">Entrar</a></Button>} />
      <main id={contentId} tabIndex={-1} className="mx-auto grid w-full max-w-6xl grid-cols-4 items-center gap-8 p-4 outline-none md:grid-cols-8 md:p-8 lg:grid-cols-12 lg:py-16">
        <div className="col-span-4 flex flex-col items-start gap-6 pt-4 md:col-span-8 lg:col-span-6 lg:pt-0">
          <div className="flex flex-col gap-2">
            <h1 className="text-4xl font-bold text-balance">Vende lo que haces sin dejar de hacerlo</h1>
            <p className="max-w-prose text-base text-pretty text-muted-foreground">La tienda para talleres: catálogo, cobros y envíos en un solo sitio.</p>
          </div>
          <Button asChild><a href="?t=form-wizard">Abrir mi tienda</a></Button>
          <Separator />
          <figure className="flex flex-col gap-3">
            <blockquote className="max-w-prose text-base text-pretty">«Antes pasaba los lunes contando pedidos. Ahora los paso en el torno.»</blockquote>
            <figcaption className="text-sm text-muted-foreground"><span className="font-medium text-foreground">Lucía Marín</span>, ceramista en Málaga</figcaption>
          </figure>
          <div className="flex flex-wrap items-center gap-3">
            <AvatarGroup aria-hidden>
              {["LM", "JR", "AS", "PD"].map((i) => <Avatar key={i} size="sm"><AvatarFallback>{i}</AvatarFallback></Avatar>)}
            </AvatarGroup>
            <p className="text-sm text-muted-foreground">Más de 1.200 talleres venden con Manteca</p>
          </div>
        </div>
        <div className="col-span-4 overflow-hidden rounded-2xl md:col-span-8 lg:col-span-6">
          <AspectRatio ratio={1}><Photo name="flowers" ratio={1} alt="Flores naranjas en un jarrón blanco sobre una mesa" /></AspectRatio>
        </div>
      </main>
    </div>
  )
}
