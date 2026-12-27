import { IconLayoutGridAdd } from "@tabler/icons-react"
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty"
import { PageHeader } from "@/components/ui/page-header"
import { AppShell } from "./app-shell"

/** Plantilla en blanco: cabecera de aplicación, título y la rejilla de 4, 8 y 12 columnas lista para rellenar. */
export default function BlankTemplate() {
  return (
    <AppShell current="">
      <PageHeader title="Título de la página" description="Qué se hace aquí, en una frase." />
      <div className="grid grid-cols-4 gap-4 md:grid-cols-8 md:gap-8 lg:grid-cols-12">
        <section aria-label="Contenido" className="col-span-4 md:col-span-8">
          <Empty variant="outline" className="h-full min-h-96 justify-center">
            <EmptyMedia><IconLayoutGridAdd /></EmptyMedia>
            <EmptyHeader>
              <EmptyTitle>Contenido principal</EmptyTitle>
              <EmptyDescription>Sustituye este bloque. Ocupa 8 de 12 columnas en escritorio.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        </section>
        <aside aria-label="Apoyo" className="col-span-4 md:col-span-8 lg:col-span-4">
          <Empty variant="outline" size="sm" className="h-full min-h-48 justify-center">
            <EmptyHeader>
              <EmptyTitle>Apoyo</EmptyTitle>
              <EmptyDescription>4 columnas. Quítalo si no hace falta.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        </aside>
      </div>
    </AppShell>
  )
}
