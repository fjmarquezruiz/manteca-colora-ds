import { AppHeader } from "@/components/ui/app-header"
import { Button } from "@/components/ui/button"
import { Link } from "@/components/ui/link"
import { SearchField } from "@/components/ui/search-field"
import { Brand, contentId } from "./app-shell"
import { alignedHeader, ContentSlot } from "./page-parts"

const navigation = [
  { label: "Guías", href: "#guias" },
  { label: "Estado del servicio", href: "#estado" },
  { label: "Novedades", href: "#novedades" },
]

const topics = ["Envíos", "Devoluciones", "Facturas", "Cambiar de plan"]

/** Plantilla de cabecera con portada de búsqueda: para un centro de ayuda o una documentación. */
export default function HeaderHeroSearchTemplate() {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <AppHeader className={alignedHeader} brand={<Brand />} contentId={contentId} navigation={navigation} actions={<Button asChild variant="secondary" size="sm"><a href="?t=contact-form">Contactar</a></Button>} />
      <section aria-labelledby="portada" className="border-b px-4 py-12 md:px-8 md:py-16">
        <div className="mx-auto flex max-w-prose flex-col items-center gap-6 text-center">
          <h1 id="portada" className="text-4xl font-bold text-balance">¿En qué te ayudamos?</h1>
          <SearchField size="lg" className="text-left" aria-label="Buscar en la ayuda" placeholder="Buscar en la ayuda…" />
          <ul aria-label="Temas frecuentes" className="flex flex-wrap justify-center gap-x-4 gap-y-2">
            {topics.map((t) => <li key={t}><Link variant="neutral" href="?t=documentation">{t}</Link></li>)}
          </ul>
        </div>
      </section>
      <ContentSlot title="Artículos" />
    </div>
  )
}
