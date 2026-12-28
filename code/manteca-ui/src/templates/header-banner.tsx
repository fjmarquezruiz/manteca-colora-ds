import * as React from "react"
import { AppHeader, type AppHeaderNavItem } from "@/components/ui/app-header"
import { Banner, bannerActionClass } from "@/components/ui/banner"
import { Button } from "@/components/ui/button"
import { Brand, contentId } from "./app-shell"
import { alignedHeader, ContentSlot } from "./page-parts"

const navigation: AppHeaderNavItem[] = [
  {
    label: "Producto",
    items: [
      { label: "Tienda online", href: "#tienda", description: "Catálogo, cesta y cobro." },
      { label: "Envíos", href: "#envios", description: "Etiquetas y seguimiento." },
      { label: "Informes", href: "#informes", description: "Ventas y stock al día." },
    ],
  },
  { label: "Precios", href: "#precios" },
  { label: "Guías", href: "#guias" },
]

/** Plantilla de cabecera con aviso: un anuncio que se puede cerrar sobre la navegación con paneles. */
export default function HeaderBannerTemplate() {
  const [open, setOpen] = React.useState(true)
  return (
    <div className="min-h-svh bg-background text-foreground">
      {open && (
        <Banner size="sm" className={alignedHeader} onDismiss={() => setOpen(false)} action={<a href="#envios" className={bannerActionClass}>Ver cómo funciona</a>}>
          Ya puedes imprimir las etiquetas de envío desde el pedido.
        </Banner>
      )}
      <AppHeader
        className={alignedHeader}
        brand={<Brand />}
        contentId={contentId}
        navigation={navigation}
        actions={
          <>
            <Button asChild variant="ghost" size="sm"><a href="?t=login">Entrar</a></Button>
            <Button asChild size="sm"><a href="?t=form-wizard">Crear cuenta</a></Button>
          </>
        }
      />
      <ContentSlot title="Inicio" />
    </div>
  )
}
