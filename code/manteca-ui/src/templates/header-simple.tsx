import { AppHeader } from "@/components/ui/app-header"
import { Button } from "@/components/ui/button"
import { Brand, contentId } from "./app-shell"
import { alignedHeader, ContentSlot } from "./page-parts"

const navigation = [
  { label: "Producto", href: "#producto" },
  { label: "Precios", href: "#precios" },
  { label: "Clientes", href: "#clientes" },
]

/** Plantilla de cabecera simple: marca, tres enlaces y dos acciones de cuenta. */
export default function HeaderSimpleTemplate() {
  return (
    <div className="min-h-svh bg-background text-foreground">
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
