import { AppHeader } from "@/components/ui/app-header"
import { Button } from "@/components/ui/button"
import { SearchField } from "@/components/ui/search-field"
import { cn } from "@/lib/utils"
import { Brand, contentId } from "./app-shell"
import { ContentSlot, CoverKicker, coverPlane, coverScreen, coverTitle } from "./page-parts"

const navigation = [
  { label: "Guías", href: "#guias" },
  { label: "Estado del servicio", href: "#estado" },
  { label: "Novedades", href: "#novedades" },
]

const topics = [
  { title: "Envíos", detail: "Plazos y roturas" },
  { title: "Devoluciones", detail: "Cómo y cuándo cobras" },
  { title: "Facturas", detail: "Descargar y cambiar datos" },
  { title: "Cambiar de plan", detail: "Precios y bajas" },
]

/** Plantilla de portada de búsqueda: para un centro de ayuda o una documentación. */
export default function HeaderHeroSearchTemplate() {
  return (
    <div className="bg-background text-foreground">
      <div className={coverScreen}>
        <AppHeader brand={<Brand />} contentId={contentId} navigation={navigation} actions={<Button asChild variant="secondary" size="sm"><a href="?t=contact-form">Contactar</a></Button>} />
        <section aria-labelledby="portada" className="flex flex-1 flex-col">
          <div className={cn(coverPlane, "flex flex-1 flex-col justify-end gap-6 border-b bg-layer-02")}>
            <CoverKicker>Ayuda</CoverKicker>
            <h1 id="portada" className={coverTitle}>¿En qué te ayudamos?</h1>
            <SearchField size="lg" className="max-w-2xl" aria-label="Buscar en la ayuda" placeholder="Buscar en la ayuda…" />
          </div>
          <ul aria-label="Temas frecuentes" className="grid gap-px border-b bg-border sm:grid-cols-2 lg:grid-cols-4">
            {topics.map((t) => (
              <li key={t.title} className="bg-background">
                <a href="?t=documentation" className="flex h-full flex-col gap-1 p-4 hover:bg-accent focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring md:p-8">
                  <span className="text-lg font-bold">{t.title}</span>
                  <span className="text-sm text-muted-foreground">{t.detail}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <ContentSlot title="Artículos" />
    </div>
  )
}
