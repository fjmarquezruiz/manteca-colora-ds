import * as React from "react"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldMessage } from "@/components/ui/field"
import { FormActions, FormSection } from "@/components/ui/form-section"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { NumberInput } from "@/components/ui/number-input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Toaster, toast } from "@/components/ui/toast"
import { MinimalHeader, Photo, useFormErrors } from "./app-shell"

const workshops = ["Masa madre, sábado 16 de enero", "Cruasán, sábado 30 de enero", "Pan de centeno, sábado 13 de febrero"]
const contacts = [["Taller", "Calle Mayor, 12"], ["Horario", "Martes a sábado, de 9 a 18"], ["Correo", "talleres@ejemplo.com"]]

/** Plantilla de formulario a dos columnas: el contexto y una foto a un lado y el formulario al otro. */
export default function FormTwoColumnTemplate() {
  const { errors, check, clear } = useFormErrors()
  const [key, setKey] = React.useState(0)
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!check(event.currentTarget)) return
    toast.success("Plaza reservada. Mira tu correo.")
    clear()
    setKey((k) => k + 1)
  }
  return (
    <div className="min-h-svh bg-background text-foreground">
      <MinimalHeader />
      <main className="mx-auto grid w-full max-w-6xl grid-cols-4 gap-8 p-4 md:grid-cols-8 md:p-8 lg:grid-cols-12">
        <div className="col-span-4 flex flex-col gap-6 md:col-span-8 lg:col-span-5">
          <div className="flex flex-col gap-1">
            <h1 className="text-2xl font-bold">Aprende a hacer pan</h1>
            <p className="max-w-prose text-sm text-muted-foreground">Talleres de cuatro horas, con un máximo de ocho personas. Te llevas lo que horneas.</p>
          </div>
          <AspectRatio ratio={4 / 3} className="overflow-hidden rounded-xl"><Photo name="window" /></AspectRatio>
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
            {contacts.map(([term, value]) => (
              <React.Fragment key={term}>
                <dt className="text-muted-foreground">{term}</dt>
                <dd>{value}</dd>
              </React.Fragment>
            ))}
          </dl>
        </div>
        <form key={key} noValidate onSubmit={submit} className="col-span-4 flex flex-col gap-8 md:col-span-8 lg:col-span-6 lg:col-start-7">
          <FormSection title="Tus datos">
            <Field>
              <Label>Nombre</Label>
              <Input name="name" autoComplete="name" required data-error="Escribe tu nombre" />
              {errors.name && <FieldMessage>{errors.name}</FieldMessage>}
            </Field>
            <Field>
              <Label>Correo</Label>
              <Input name="email" type="email" autoComplete="email" required data-error="Escribe un correo como nombre@ejemplo.com" />
              {errors.email && <FieldMessage>{errors.email}</FieldMessage>}
            </Field>
            <Field>
              <Label optional>Teléfono</Label>
              <Input name="phone" type="tel" autoComplete="tel" />
            </Field>
          </FormSection>
          <FormSection title="Tu taller" divider>
            <Field>
              <Label>Fecha</Label>
              <Select name="workshop" defaultValue={workshops[0]}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>{workshops.map((w) => <SelectItem key={w} value={w}>{w}</SelectItem>)}</SelectContent>
              </Select>
            </Field>
            <Field>
              <Label>Plazas</Label>
              <FieldDescription>45 € por persona.</FieldDescription>
              <NumberInput name="places" defaultValue={1} min={1} max={8} className="w-32" />
            </Field>
            <Field>
              <Label optional>Alergias o dudas</Label>
              <Textarea name="notes" />
            </Field>
          </FormSection>
          <FormActions>
            <Button type="submit">Reservar plaza</Button>
          </FormActions>
        </form>
      </main>
      <Toaster />
    </div>
  )
}
