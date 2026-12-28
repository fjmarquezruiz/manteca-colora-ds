import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Toaster, toast } from "@/components/ui/toast"
import { contentId, Photo, type PhotoName } from "./app-shell"
import { SiteHeader } from "./page-parts"

const products: { name: PhotoName; title: string; text: string; price: number }[] = [
  { name: "chair", title: "Silla Patio", text: "Polipropileno de una pieza, apilable.", price: 89 },
  { name: "pendant", title: "Lámpara Peonza", text: "Vidrio color teja y cable textil.", price: 120 },
  { name: "flowers", title: "Jarrón Leche", text: "Gres esmaltado en blanco, 24 cm.", price: 42 },
  { name: "window", title: "Taza Ventana", text: "Gres naranja, 30 cl.", price: 18 },
  { name: "bowl", title: "Cuenco Estría", text: "Loza acanalada para fruta.", price: 34 },
  { name: "vase", title: "Jarrón Teja", text: "Barro cocido con esmalte degradado.", price: 56 },
]

const euros = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" })

/** Plantilla de galería de producto: presentación partida y rejilla de productos con precio. */
export default function ProductGalleryTemplate() {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <SiteHeader />
      <main id={contentId} className="mx-auto flex w-full max-w-6xl flex-col gap-8 p-4 md:p-8">
        <header className="grid gap-4 md:grid-cols-2 md:gap-8">
          <h1 className="text-3xl font-bold">Piezas para todos los días</h1>
          <div className="flex flex-col items-start gap-4">
            <p className="text-base text-muted-foreground">Tiradas cortas de talleres que conocemos. Envío en 48 horas y devolución gratis durante 30 días.</p>
            <Button asChild><a href="#catalogo">Ver el catálogo</a></Button>
          </div>
        </header>
        <ul id="catalogo" className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {products.map((p) => (
            <li key={p.name}>
              <Card size="sm" className="h-full gap-0 overflow-hidden p-0">
                <AspectRatio ratio={1}><Photo name={p.name} ratio={1} /></AspectRatio>
                <div className="flex flex-1 flex-col gap-3 border-t p-4">
                  <CardHeader className="flex-1">
                    <CardTitle>{p.title}</CardTitle>
                    <CardDescription>{p.text}</CardDescription>
                  </CardHeader>
                  <CardFooter className="items-center justify-between">
                    <p className="text-base font-bold">{euros.format(p.price)}</p>
                    <Button variant="secondary" aria-label={`Añadir ${p.title} a la cesta`} onClick={() => toast.success(`${p.title}, en la cesta`)}>Añadir</Button>
                  </CardFooter>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </main>
      <Toaster />
    </div>
  )
}
