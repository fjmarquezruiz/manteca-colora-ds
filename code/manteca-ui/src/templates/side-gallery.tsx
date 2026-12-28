import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Brand, contentId, Photo, type PhotoName } from "./app-shell"

const photos: { name: PhotoName; alt: string }[] = [
  { name: "chair", alt: "Silla naranja contra una pared blanca" },
  { name: "mandarin", alt: "Mandarina con hojas sobre blanco" },
  { name: "pendant", alt: "Lámpara colgante de color teja" },
  { name: "wallLamp", alt: "Aplique blanco sobre una fachada naranja" },
  { name: "plate", alt: "Vaso y gajos de naranja en un plato" },
  { name: "flowers", alt: "Flores naranjas en un jarrón blanco" },
  { name: "tangerine", alt: "Mandarinas con hojas sobre una mesa" },
  { name: "stripes", alt: "Persiana naranja" },
  { name: "stand", alt: "Naranjas en un soporte blanco" },
]

const figures = [
  ["320", "piezas al año"],
  ["14", "artesanos"],
  ["8", "años de taller"],
]

/** Plantilla de galería lateral: texto y cifras a un lado y una rejilla de fotos al otro. */
export default function SideGalleryTemplate() {
  return (
    <main id={contentId} className="grid min-h-svh grid-cols-1 content-center items-center gap-8 bg-background p-4 text-foreground md:p-8 lg:grid-cols-2">
      <div className="flex max-w-lg flex-col items-start gap-6">
        <p className="text-base font-bold"><Brand /></p>
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold">Hecho a mano, pieza a pieza</h1>
          <p className="text-base text-muted-foreground">Cerámica, textil y luz de talleres pequeños. Cada colección sale cuando está lista.</p>
        </div>
        <Button asChild><a href="?t=product-gallery">Ver la colección</a></Button>
        <Separator />
        <dl className="flex flex-wrap gap-8">
          {figures.map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="text-sm text-muted-foreground">{label}</dt>
              <dd className="text-xl font-bold">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <ul className="grid grid-cols-3 gap-2 md:gap-4">
        {photos.map((p) => (
          <li key={p.name} className="overflow-hidden rounded-md">
            <AspectRatio ratio={1}><Photo name={p.name} ratio={1} alt={p.alt} /></AspectRatio>
          </li>
        ))}
      </ul>
    </main>
  )
}
