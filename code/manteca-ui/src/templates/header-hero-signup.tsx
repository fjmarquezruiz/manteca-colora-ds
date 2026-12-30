import { AppHeader } from "@/components/ui/app-header"
import { Button } from "@/components/ui/button"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Toaster, toast } from "@/components/ui/toast"
import { cn } from "@/lib/utils"
import { Brand, contentId } from "./app-shell"
import { ContentSlot, CoverKicker, CoverPhoto, coverPlane, coverScreen, coverTitle } from "./page-parts"

const navigation = [
  { label: "Producto", href: "#producto" },
  { label: "Precios", href: "#precios" },
  { label: "Ayuda", href: "#ayuda" },
]

/** Plantilla de portada de alta: el mensaje y el correo para empezar, junto a una foto a sangre. */
export default function HeaderHeroSignupTemplate() {
  return (
    <div className="bg-background text-foreground">
      <div className={coverScreen}>
        <AppHeader brand={<Brand />} contentId={contentId} navigation={navigation} actions={<Button asChild variant="ghost" size="sm"><a href="?t=login">Entrar</a></Button>} />
        <section aria-labelledby="portada" className="flex flex-1 flex-col border-b lg:grid lg:grid-cols-12">
          <div className={cn(coverPlane, "flex flex-col justify-end gap-6 lg:col-span-7")}>
            <CoverKicker>Para talleres</CoverKicker>
            <h1 id="portada" className={coverTitle}>Tu tienda, abierta esta tarde</h1>
            <p className="max-w-prose text-lg text-pretty">Tú haces las piezas. Del cobro y los envíos nos ocupamos nosotros.</p>
            <form
              className="flex w-full max-w-md flex-col gap-2 sm:flex-row sm:items-start"
              onSubmit={(e) => {
                e.preventDefault()
                toast.success("Revisa tu correo para seguir")
                e.currentTarget.reset()
              }}
            >
              <Field className="flex-1">
                <Label className="sr-only">Correo electrónico</Label>
                <Input size="lg" type="email" name="email" required autoComplete="email" placeholder="tu@correo.com" />
              </Field>
              <Button size="lg" type="submit">Empezar gratis</Button>
            </form>
            <p className="text-xs text-muted-foreground">30 días gratis, sin tarjeta. Datos de ejemplo.</p>
          </div>
          <CoverPhoto name="vase" ratio={3 / 4} alt="Jarrón de cerámica y un marco blanco sobre una mesa oscura" className="flex-1 lg:col-span-5" />
        </section>
      </div>
      <ContentSlot title="Más sobre el producto" />
      <Toaster />
    </div>
  )
}
