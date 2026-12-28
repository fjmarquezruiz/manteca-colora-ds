import { Brand } from "./app-shell"
import { copyright, FooterNav, FooterPage, legalLinks, SocialLinks } from "./page-parts"

/** Plantilla de pie sencillo: marca, enlaces y aviso legal. */
export default function FooterSimpleTemplate() {
  return (
    <FooterPage
      title="Pie sencillo"
      footer={
        <footer className="border-t">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 p-4 py-8 md:px-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-base font-bold"><Brand /></p>
              <FooterNav label="Pie de página" links={[{ label: "Productos", href: "?t=product-gallery" }, { label: "Guías", href: "?t=documentation" }, { label: "Contacto", href: "?t=contact-form" }, ...legalLinks.slice(0, 2)]} />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground">{copyright}</p>
              <SocialLinks className="-ml-2 md:-mr-2 md:ml-0" />
            </div>
          </div>
        </footer>
      }
    />
  )
}
