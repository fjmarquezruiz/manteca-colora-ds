import * as React from "react"
import { Button } from "@/components/ui/button"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { Item, ItemContent, ItemDescription, ItemGroup, ItemTitle } from "@/components/ui/item"
import { SearchField } from "@/components/ui/search-field"
import { contentId } from "./app-shell"
import { SiteHeader } from "./page-parts"

const groups = [
  {
    title: "Primeros pasos",
    topics: [
      { title: "Crea tu catálogo", text: "Sube productos, fotos y precios, uno a uno o desde una hoja." },
      { title: "Cobra tus pedidos", text: "Activa el pago con tarjeta y decide cuándo recibes el dinero." },
      { title: "Configura los envíos", text: "Zonas, tarifas y recogida en el taller." },
      { title: "Da estilo a tu tienda", text: "Logotipo, colores y la portada que ven tus clientes." },
    ],
  },
  {
    title: "El día a día",
    topics: [
      { title: "Prepara un pedido", text: "Del aviso de compra a la etiqueta de envío." },
      { title: "Atiende a tus clientes", text: "Mensajes, devoluciones y reembolsos." },
      { title: "Entiende tus ventas", text: "Qué significa cada cifra del resumen." },
      { title: "Ajusta tu cuenta", text: "Accesos del equipo, avisos y facturación." },
    ],
  },
]

const plain = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()

/** Plantilla de índice de documentación: presentación, búsqueda y temas en dos listas de enlaces. */
export default function DocumentationTemplate() {
  const [query, setQuery] = React.useState("")
  const shown = groups
    .map((g) => ({ ...g, topics: g.topics.filter((t) => plain(`${t.title} ${t.text}`).includes(plain(query))) }))
    .filter((g) => g.topics.length)
  const total = shown.reduce((n, g) => n + g.topics.length, 0)

  return (
    <div className="min-h-svh bg-background text-foreground">
      <SiteHeader />
      <main id={contentId} className="mx-auto flex w-full max-w-6xl flex-col gap-12 p-4 md:p-8">
        <div className="flex flex-col items-start gap-6 rounded-lg bg-layer-02 p-6 md:p-12">
          <div className="flex max-w-prose flex-col gap-2">
            <h1 className="text-3xl font-bold">Centro de ayuda</h1>
            <p className="text-base text-muted-foreground">Guías cortas para abrir tu tienda, vender y enviar sin atascos.</p>
          </div>
          <SearchField aria-label="Buscar en la ayuda" placeholder="Busca «envíos», «pagos»…" size="lg" className="max-w-md" value={query} onValueChange={setQuery} />
          <Button asChild><a href="?t=documentation-technical">Empezar por lo básico</a></Button>
        </div>
        <p role="status" className="sr-only">{query && `${total} ${total === 1 ? "guía" : "guías"}`}</p>
        {shown.length === 0 && (
          <Empty variant="outline">
            <EmptyHeader>
              <EmptyTitle>No hay guías con «{query}»</EmptyTitle>
              <EmptyDescription>Prueba con otra palabra o borra la búsqueda.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        )}
        <div className="grid gap-8 md:grid-cols-2">
          {shown.map((g) => (
            <section key={g.title} aria-label={g.title} className="flex min-w-0 flex-col gap-2">
              <h2 className="text-base font-bold">{g.title}</h2>
              <ItemGroup className="-mx-3 w-auto">
                {g.topics.map(({ title, text }) => (
                  <Item key={title} asChild size="sm">
                    <a href="?t=documentation-technical">
                      <ItemContent>
                        <ItemTitle className="text-sm">{title}</ItemTitle>
                        <ItemDescription>{text}</ItemDescription>
                      </ItemContent>
                    </a>
                  </Item>
                ))}
              </ItemGroup>
            </section>
          ))}
        </div>
      </main>
    </div>
  )
}
