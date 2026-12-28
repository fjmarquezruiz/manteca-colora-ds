import { AspectRatio } from "@/components/ui/aspect-ratio"
import { cn } from "@/lib/utils"
import { contentId, Photo, type PhotoName } from "./app-shell"

/** `wide`: ocupa dos columnas y marca el ritmo. */
const photos: { name: PhotoName; title: string; wide?: boolean }[] = [
  { name: "stand", title: "Fruta de temporada", wide: true },
  { name: "pendant", title: "Luz de tarde" },
  { name: "chair", title: "Un sitio para parar" },
  { name: "mandarin", title: "Lo sencillo" },
  { name: "wallLamp", title: "Camino al taller" },
  { name: "flowers", title: "Flores que duran" },
  { name: "window", title: "La primera taza", wide: true },
]

/** Plantilla de galería mixta: fotos de una y dos columnas en la misma rejilla. */
export default function MixedGalleryTemplate() {
  return (
    <main id={contentId} className="mx-auto flex min-h-svh w-full max-w-6xl flex-col gap-8 bg-background p-4 text-foreground md:p-8">
      <header className="flex max-w-prose flex-col gap-2 pt-8">
        <h1 className="text-3xl font-bold">Un día en el taller</h1>
        <p className="text-base text-muted-foreground">De la primera taza a la última luz, contado en siete fotos.</p>
      </header>
      <ul className="grid gap-4 md:grid-cols-3 md:gap-8">
        {photos.map((p) => (
          <li key={p.name} className={cn(p.wide && "md:col-span-2")}>
            <figure className="flex h-full flex-col gap-2">
              {/* En fila, la foto ancha toma el alto de sus vecinas. */}
              <div className={cn("overflow-hidden rounded-lg", p.wide && "md:relative md:flex-1")}>
                <AspectRatio ratio={4 / 3} className={cn(p.wide && "md:!absolute md:!inset-0")}>
                  <Photo name={p.name} ratio={p.wide ? 16 / 9 : 4 / 3} />
                </AspectRatio>
              </div>
              <figcaption className="text-sm">{p.title}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </main>
  )
}
