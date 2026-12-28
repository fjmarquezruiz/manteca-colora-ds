import * as React from "react"
import { Button } from "@/components/ui/button"
import { Field, FieldMessage } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { useFormErrors } from "./app-shell"
import { copyright, FooterColumns, FooterNav, FooterPage, legalLinks } from "./page-parts"

/** Plantilla de pie con suscripción al boletín. Sustituye el envío por el de tu servicio de correo. */
export default function FooterNewsletterTemplate() {
  const { errors, check, clear } = useFormErrors()
  const [sent, setSent] = React.useState("")
  const subscribe = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    if (!check(form)) return setSent("")
    setSent(String(new FormData(form).get("email")))
    form.reset()
  }
  return (
    <FooterPage
      title="Pie con suscripción"
      footer={
        <footer className="border-t">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 p-4 py-12 md:px-8">
            <div className="grid grid-cols-4 gap-8 md:grid-cols-8 lg:grid-cols-12">
              <section aria-labelledby="boletin" className="col-span-4 flex flex-col gap-4 md:col-span-8 lg:col-span-5">
                <div className="flex flex-col gap-1">
                  <h2 id="boletin" className="text-base font-bold">Novedades del taller</h2>
                  <p className="text-sm text-muted-foreground">Un correo al mes con piezas nuevas. Sin publicidad de terceros.</p>
                </div>
                <form noValidate onSubmit={subscribe} onChange={clear} className="flex max-w-md flex-col gap-2 xs:flex-row xs:items-start">
                  <div className="min-w-0 flex-1">
                    <Field status={errors.email ? "error" : undefined}>
                      <Label className="sr-only">Correo electrónico</Label>
                      <Input name="email" type="email" required autoComplete="email" placeholder="tu@correo.com" data-error="Escribe un correo válido, como tu@correo.com" />
                      {errors.email && <FieldMessage>{errors.email}</FieldMessage>}
                    </Field>
                  </div>
                  <Button type="submit">Suscribirme</Button>
                </form>
                <p role="status" className="text-sm text-muted-foreground empty:hidden">{sent && `Te has suscrito con ${sent}.`}</p>
              </section>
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
