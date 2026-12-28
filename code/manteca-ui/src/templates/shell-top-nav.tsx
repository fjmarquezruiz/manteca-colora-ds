import * as React from "react"
import { IconShoppingBag } from "@tabler/icons-react"
import { AppHeader, type AppHeaderNavItem } from "@/components/ui/app-header"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { SearchField } from "@/components/ui/search-field"
import { Toaster, toast } from "@/components/ui/toast"
import { AccountMenu, Brand, Photo, Section, contentId } from "./app-shell"

const navigation: AppHeaderNavItem[] = [
  {
    label: "Tienda",
    items: [
      { label: "Vajilla", href: "#vajilla", description: "Platos, cuencos y tazas." },
      { label: "Jarrones", href: "#jarrones", description: "Piezas únicas de gres." },
      { label: "Regalos", href: "#regalos", description: "Listos para envolver." },
    ],
  },
  { label: "Colecciones", href: "#colecciones" },
  { label: "Talleres", href: "#talleres" },
]

const products = [
  { name: "Cuenco Alba", detail: "Gres esmaltado", price: "24 €", photo: { name: "bowl", focus: [0.62, 0.5] as [number, number], zoom: 1.4 }, tag: "Nuevo" },
  { name: "Jarrón Duna", detail: "Gres mate, 28 cm", price: "68 €", photo: { name: "vase", focus: [0.17, 0.5] as [number, number], zoom: 1 } },
  { name: "Taza Niebla", detail: "300 ml", price: "18 €", photo: { name: "mug", focus: [0.82, 0.38] as [number, number], zoom: 2 } },
  { name: "Plato Sol", detail: "26 cm", price: "22 €", photo: { name: "plate", focus: [0.55, 0.65] as [number, number], zoom: 1.2 }, tag: "Últimas 3" },
] as const

const collections = [
  { name: "Mesa de diario", detail: "12 piezas que aguantan el lavavajillas.", photo: { name: "window", focus: [0.4, 0.6] as [number, number], zoom: 1 } },
  { name: "Serie Tierra", detail: "Barro sin esmaltar, cocido a 1.240 °C.", photo: { name: "vase", focus: [0.5, 0.55] as [number, number], zoom: 1 } },
] as const

/** Plantilla de navegación superior: cabecera con paneles, búsqueda y cesta sobre una portada de tienda. */
export default function ShellTopNavTemplate() {
  const [items, setItems] = React.useState(0)
  const add = (name: string) => {
    setItems((n) => n + 1)
    toast.success(`${name} en la cesta`)
  }
  return (
    <div className="min-h-svh bg-background text-foreground">
      <AppHeader
        brand={<Brand />}
        contentId={contentId}
        navigation={navigation}
        search={<SearchField size="sm" aria-label="Buscar en la tienda" placeholder="Buscar piezas…" />}
        actions={
          <>
            <Button variant="ghost" size="icon-md" className="relative" aria-label={items ? `Cesta, ${items} ${items === 1 ? "artículo" : "artículos"}` : "Cesta vacía"}>
              <IconShoppingBag aria-hidden />
              {items > 0 && <Badge aria-hidden className="absolute top-0 left-1/2 h-4 min-w-4 px-1 ring-2 ring-background">{items}</Badge>}
            </Button>
            <AccountMenu />
          </>
        }
      />
      <main id={contentId} tabIndex={-1} className="mx-auto flex w-full max-w-6xl flex-col gap-12 p-4 outline-none md:p-8">
        <Card className="grid gap-0 overflow-hidden p-0 md:grid-cols-2">
          <div className="flex flex-col items-start justify-center gap-4 p-6 md:p-12">
            <h1 className="text-2xl font-bold text-balance">La colección de invierno ya está en el horno</h1>
            <p className="text-sm text-muted-foreground">Piezas de gres hechas a mano en Málaga, en tandas pequeñas.</p>
            <Button onClick={() => toast.info("Abre aquí tu colección")}>Ver la colección</Button>
          </div>
          <AspectRatio ratio={4 / 3}><Photo name="stand" focus={[0.55, 0.45]} /></AspectRatio>
        </Card>
        <Section title="Recién salidas" actions={<Button variant="ghost" size="sm">Ver todo</Button>}>
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-8">
            {products.map((p) => (
              <li key={p.name} className="flex flex-col gap-3">
                <AspectRatio ratio={4 / 3} className="overflow-hidden rounded-xl"><Photo {...p.photo} /></AspectRatio>
                <div className="flex flex-1 flex-col items-start gap-1">
                  <h3 className="text-sm font-medium">{p.name}</h3>
                  <p className="text-sm text-muted-foreground">{p.detail}</p>
                  <p className="flex flex-wrap items-center gap-2 text-sm font-bold">
                    {p.price}
                    {"tag" in p && <Badge variant="secondary">{p.tag}</Badge>}
                  </p>
                </div>
                <Button variant="secondary" size="sm" aria-label={`Añadir ${p.name} a la cesta`} onClick={() => add(p.name)}>Añadir</Button>
              </li>
            ))}
          </ul>
        </Section>
        <Section title="Colecciones" divider>
          <div className="grid gap-4 md:grid-cols-2 md:gap-8">
            {collections.map((c) => (
              <Card key={c.name} asChild className="gap-0 overflow-hidden p-0">
                <a href="#colecciones">
                  <AspectRatio ratio={16 / 9}><Photo {...c.photo} ratio={16 / 9} /></AspectRatio>
                  <span className="flex flex-col gap-1 border-t p-6">
                    <span className="text-base font-bold">{c.name}</span>
                    <span className="text-sm text-muted-foreground">{c.detail}</span>
                  </span>
                </a>
              </Card>
            ))}
          </div>
        </Section>
      </main>
      <Toaster />
    </div>
  )
}
