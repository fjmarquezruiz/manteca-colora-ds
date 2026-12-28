import * as React from "react"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { PageHeader } from "@/components/ui/page-header"
import { SearchField } from "@/components/ui/search-field"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { AppShell, Photo, type PhotoName } from "./app-shell"

const items: { name: PhotoName; title: string; detail: string; category: string }[] = [
  { name: "chair", title: "Silla Patio", detail: "6 fotos · 2 de diciembre", category: "Muebles" },
  { name: "pendant", title: "Lámpara Peonza", detail: "4 fotos · 14 de diciembre", category: "Luz" },
  { name: "wallLamp", title: "Aplique Luna", detail: "3 fotos · 20 de noviembre", category: "Luz" },
  { name: "flowers", title: "Jarrón Leche", detail: "8 fotos · 18 de diciembre", category: "Cerámica" },
  { name: "bowl", title: "Cuenco Estría", detail: "5 fotos · 9 de diciembre", category: "Cerámica" },
  { name: "vase", title: "Jarrón Teja", detail: "7 fotos · 27 de diciembre", category: "Cerámica" },
  { name: "window", title: "Taza Ventana", detail: "4 fotos · 1 de diciembre", category: "Cerámica" },
]

const categories = ["Cerámica", "Luz", "Muebles"]
const plain = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()

/** Plantilla de biblioteca: búsqueda, filtro por categoría, orden y tarjetas agrupadas. */
export default function LibraryTemplate() {
  const [query, setQuery] = React.useState("")
  const [category, setCategory] = React.useState("Todo")
  const [order, setOrder] = React.useState("az")

  const found = items
    .filter((i) => (category === "Todo" || i.category === category) && plain(i.title).includes(plain(query)))
    .sort((a, b) => (order === "az" ? 1 : -1) * a.title.localeCompare(b.title, "es"))
  const groups = categories.map((c) => ({ title: c, items: found.filter((i) => i.category === c) })).filter((g) => g.items.length)
  const clear = () => {
    setQuery("")
    setCategory("Todo")
  }

  return (
    <AppShell current="">
      <PageHeader title="Biblioteca" description="Las fotos de tus productos, listas para la tienda y el catálogo." />
      <div className="flex flex-col gap-4">
        <SearchField aria-label="Buscar en la biblioteca" placeholder="Buscar por nombre…" value={query} onValueChange={setQuery} />
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* -m-1 y p-1 dejan sitio al anillo de foco al desplazar en móvil. */}
          <div className="-m-1 max-w-full overflow-x-auto p-1">
            <ToggleGroup type="single" size="sm" aria-label="Categoría" value={category} onValueChange={(v) => v && setCategory(v)}>
              {["Todo", ...categories].map((c) => <ToggleGroupItem key={c} value={c}>{c}</ToggleGroupItem>)}
            </ToggleGroup>
          </div>
          <Select value={order} onValueChange={setOrder}>
            <SelectTrigger size="sm" className="w-32" aria-label="Orden"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="az">De la A a la Z</SelectItem>
              <SelectItem value="za">De la Z a la A</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <p role="status" className="sr-only">{found.length} {found.length === 1 ? "producto" : "productos"}</p>
      {groups.length === 0 && (
        <Empty variant="outline">
          <EmptyHeader>
            <EmptyTitle>Nada con ese nombre</EmptyTitle>
            <EmptyDescription>Cambia la búsqueda o la categoría.</EmptyDescription>
          </EmptyHeader>
          <EmptyContent><Button variant="secondary" onClick={clear}>Quitar filtros</Button></EmptyContent>
        </Empty>
      )}
      {groups.map((g) => (
        <section key={g.title} aria-label={g.title} className="flex flex-col gap-4 border-t pt-8">
          <h2 className="text-base font-bold">{g.title}</h2>
          <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {g.items.map((i) => (
              <li key={i.name}>
                <Card asChild size="sm" className="h-full gap-0 overflow-hidden p-0">
                  <a href="?t=product-gallery">
                    <AspectRatio ratio={4 / 3}><Photo name={i.name} /></AspectRatio>
                    <CardHeader className="border-t p-4">
                      <CardTitle>{i.title}</CardTitle>
                      <CardDescription>{i.detail}</CardDescription>
                    </CardHeader>
                  </a>
                </Card>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </AppShell>
  )
}
