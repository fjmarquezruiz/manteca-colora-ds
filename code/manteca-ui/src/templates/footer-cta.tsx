import { Button } from "@/components/ui/button"
import { Brand } from "./app-shell"
import { copyright, FooterNav, FooterPage, footerGroups, legalLinks, SocialLinks } from "./page-parts"

/** Plantilla de pie con una última llamada a la acción antes de los enlaces. */
export default function FooterCtaTemplate() {
  return (
    <FooterPage
      title="Pie con llamada a la acción"
      footer={
        <footer className="border-t">
          <section aria-labelledby="empieza" className="bg-layer-02">
            <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 p-4 py-12 text-center md:px-8">
              <div className="flex flex-col gap-2">
                <h2 id="empieza" className="text-2xl font-bold text-balance">Abre tu tienda esta tarde</h2>
                <p className="max-w-prose text-base text-pretty text-muted-foreground">Tú haces las piezas; del cobro y los envíos nos ocupamos nosotros.</p>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                <Button asChild><a href="?t=form-wizard">Crear mi tienda</a></Button>
                <Button asChild variant="secondary"><a href="?t=contact-form">Hablar con nosotros</a></Button>
              </div>
            </div>
          </section>
          <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 p-4 py-8 text-center md:px-8">
            <p className="text-base font-bold"><Brand /></p>
            <FooterNav label="Pie de página" links={footerGroups.map((g) => g.links[0]).concat(legalLinks.slice(0, 2))} className="justify-center" />
            <SocialLinks />
            <p className="text-sm text-muted-foreground">{copyright}</p>
          </div>
        </footer>
      }
    />
  )
}
