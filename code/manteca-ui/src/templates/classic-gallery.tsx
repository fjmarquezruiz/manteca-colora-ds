import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { contentId, Photo, type PhotoName } from "./app-shell"

const photos: { name: PhotoName; title: string; category: string }[] = [
  { name: "chair", title: "Silla junto a la pared", category: "Casa" },
  { name: "mandarin", title: "Mandarina con hojas", category: "Cocina" },
  { name: "wallLamp", title: "Aplique en la fachada", category: "Calle" },
  { name: "plate", title: "Merienda al sol", category: "Cocina" },
  { name: "pendant", title: "Lámpara colgante", category: "Casa" },
  { name: "tangerine", title: "Recién cogidas", category: "Cocina" },
  { name: "stripes", title: "Persiana cerrada", category: "Calle" },
  { name: "flowers", title: "Flores secas", category: "Casa" },
]

const categories = ["Todo", "Casa", "Cocina", "Calle"]

/** Plantilla de galería clásica: título centrado, categorías en pestañas y una rejilla uniforme. */
export default function ClassicGalleryTemplate() {
  return (
    <main id={contentId} className="mx-auto flex min-h-svh w-full max-w-7xl flex-col gap-8 bg-background p-4 text-foreground md:p-8">
      <header className="mx-auto flex max-w-prose flex-col gap-2 pt-8 text-center">
        <h1 className="text-3xl font-bold">Cuaderno de color</h1>
        <p className="text-base text-muted-foreground">Fotos del taller y de sus alrededores, con el naranja como hilo.</p>
      </header>
      <Tabs defaultValue="Todo" variant="line" size="sm" className="gap-6">
        <TabsList aria-label="Categorías" className="mx-auto w-fit max-w-full">
          {categories.map((c) => <TabsTrigger key={c} value={c}>{c}</TabsTrigger>)}
        </TabsList>
        {categories.map((c) => (
          <TabsContent key={c} value={c}>
            <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-8 lg:grid-cols-4">
              {photos.filter((p) => c === "Todo" || p.category === c).map((p) => (
                <li key={p.name}>
                  <figure className="flex flex-col gap-2">
                    <div className="overflow-hidden rounded-lg">
                      <AspectRatio ratio={4 / 5}><Photo name={p.name} ratio={4 / 5} alt="" /></AspectRatio>
                    </div>
                    <figcaption className="text-sm">{p.title}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </TabsContent>
        ))}
      </Tabs>
    </main>
  )
}
