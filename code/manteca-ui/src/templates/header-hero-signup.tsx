import { AppHeader } from "@/components/ui/app-header"
import { Button } from "@/components/ui/button"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Toaster, toast } from "@/components/ui/toast"
import { Brand, contentId } from "./app-shell"
import { alignedHeader, ContentSlot } from "./page-parts"

const navigation = [
  { label: "Producto", href: "#producto" },
  { label: "Precios", href: "#precios" },
  { label: "Ayuda", href: "#ayuda" },
]

/** Plantilla de cabecera con portada de alta: mensaje centrado y el correo para empezar. */
export default function HeaderHeroSignupTemplate() {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <AppHeader className={`${alignedHeader} border-b-0 bg-layer-02`} brand={<Brand />} contentId={contentId} navigation={navigation} actions={<Button asChild variant="ghost" size="sm"><a href="?t=login">Entrar</a></Button>} />
      <section aria-labelledby="portada" className="border-b bg-layer-02 px-4 py-12 md:px-8 md:py-24">
        <div className="mx-auto flex max-w-prose flex-col items-center gap-6 text-center">
          <div className="flex flex-col gap-2">
            <h1 id="portada" className="text-4xl font-bold text-balance">Tu tienda, abierta esta tarde</h1>
            <p className="text-base text-pretty text-muted-foreground">Tú haces las piezas. Del cobro y los envíos nos ocupamos nosotros.</p>
          </div>
          <form
            className="flex w-full max-w-sm flex-col gap-2 text-left sm:flex-row sm:items-start"
            onSubmit={(e) => {
              e.preventDefault()
              toast.success("Revisa tu correo para seguir")
              e.currentTarget.reset()
            }}
          >
            <Field className="flex-1">
              <Label className="sr-only">Correo electrónico</Label>
              <Input type="email" name="email" required autoComplete="email" placeholder="tu@correo.com" />
            </Field>
            <Button type="submit">Empezar gratis</Button>
          </form>
          <p className="text-xs text-muted-foreground">30 días gratis. Sin tarjeta.</p>
        </div>
      </section>
      <ContentSlot title="Más sobre el producto" />
      <Toaster />
    </div>
  )
}
