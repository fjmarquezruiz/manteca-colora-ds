import { Separator } from "@/components/ui/separator"
import { Brand } from "./app-shell"
import { copyright, FooterColumns, FooterNav, FooterPage, legalLinks, SocialLinks } from "./page-parts"

/** Plantilla de pie en columnas: marca con redes y tres grupos de enlaces. */
export default function FooterColumnsTemplate() {
  return (
    <FooterPage
      title="Pie en columnas"
      footer={
        <footer className="border-t">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 p-4 py-12 md:px-8">
            <div className="grid grid-cols-4 gap-8 md:grid-cols-8 lg:grid-cols-12">
              <div className="col-span-4 flex flex-col items-start gap-4 md:col-span-8 lg:col-span-5">
                <div className="flex flex-col gap-1">
                  <p className="text-base font-bold"><Brand /></p>
                  <p className="max-w-prose text-sm text-muted-foreground">Cerámica de taller, hecha a mano y enviada desde nuestro obrador.</p>
                </div>
                <SocialLinks className="-ml-2" />
              </div>
              <FooterColumns className="col-span-4 md:col-span-8 lg:col-span-7" />
            </div>
            <Separator />
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground">{copyright}</p>
              <FooterNav label="Legal" links={legalLinks} />
            </div>
          </div>
        </footer>
      }
    />
  )
}
