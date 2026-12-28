import * as React from "react"
import { IconChartBar, IconCreditCard, IconPackage, IconPalette, IconSettings, IconShoppingBag, IconTruck, IconUsers } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { SearchField } from "@/components/ui/search-field"
import { contentId } from "./app-shell"
import { SiteHeader } from "./page-parts"

const groups = [
  {
    title: "Primeros pasos",
    topics: [
      { title: "Crea tu catálogo", text: "Sube productos, fotos y precios, uno a uno o desde una hoja.", icon: IconShoppingBag },
      { title: "Cobra tus pedidos", text: "Activa el pago con tarjeta y decide cuándo recibes el dinero.", icon: IconCreditCard },
      { title: "Configura los envíos", text: "Zonas, tarifas y recogida en el taller.", icon: IconTruck },
      { title: "Da estilo a tu tienda", text: "Logotipo, colores y la portada que ven tus clientes.", icon: IconPalette },
    ],
  },
  {
    title: "El día a día",
    topics: [
      { title: "Prepara un pedido", text: "Del aviso de compra a la etiqueta de envío.", icon: IconPackage },
      { title: "Atiende a tus clientes", text: "Mensajes, devoluciones y reembolsos.", icon: IconUsers },
      { title: "Entiende tus ventas", text: "Qué significa cada cifra del resumen.", icon: IconChartBar },
      { title: "Ajusta tu cuenta", text: "Accesos del equipo, avisos y facturación.", icon: IconSettings },
    ],
  },
]

const plain = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()

/** Plantilla de índice de documentación: presentación, búsqueda y temas en tarjetas pulsables. */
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
        <div className="flex flex-col items-start gap-6 rounded-xl bg-layer-02 p-6 md:p-12">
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
        {shown.map((g) => (
          <section key={g.title} aria-label={g.title} className="flex flex-col gap-4">
            <h2 className="text-base font-bold">{g.title}</h2>
            <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {g.topics.map(({ title, text, icon: Icon }) => (
                <li key={title}>
                  <Card asChild size="sm" className="h-full">
                    <a href="?t=documentation-technical">
                      <Icon aria-hidden className="size-5" />
                      <CardHeader>
                        <CardTitle>{title}</CardTitle>
                        <CardDescription>{text}</CardDescription>
                      </CardHeader>
                    </a>
                  </Card>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
    </div>
  )
}
