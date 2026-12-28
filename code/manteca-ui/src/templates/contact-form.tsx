import * as React from "react"
import { IconClock, IconLeaf, IconTruckDelivery } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldDescription, FieldMessage } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Toaster, toast } from "@/components/ui/toast"
import { MinimalHeader, useFormErrors } from "./app-shell"

const reasons = [
  { icon: IconClock, title: "Respuesta en un día", text: "Te escribimos con precio y disponibilidad." },
  { icon: IconLeaf, title: "Hecho esa mañana", text: "Horneamos de madrugada lo que sale por la puerta." },
  { icon: IconTruckDelivery, title: "Te lo llevamos", text: "Reparto en la ciudad desde 60 €." },
]
const needs = ["Pan", "Bollería", "Tartas", "Desayunos", "Otra cosa"]
const budgets = ["Menos de 100 €", "De 100 a 300 €", "De 300 a 1.000 €", "Más de 1.000 €"]
const sources = ["Paso por la tienda", "Me lo recomendaron", "Buscando en internet"]

/** Plantilla de contacto: qué se ofrece y un formulario de una columna. */
export default function ContactFormTemplate() {
  const { errors, check, clear } = useFormErrors()
  const [key, setKey] = React.useState(0)
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!check(event.currentTarget)) return
    toast.success("Mensaje enviado. Te contestamos mañana.")
    clear()
    setKey((k) => k + 1)
  }
  return (
    <div className="min-h-svh bg-background text-foreground">
      <MinimalHeader />
      <main className="mx-auto flex w-full max-w-2xl flex-col gap-8 p-4 md:p-8">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold">Cuéntanos tu encargo</h1>
          <p className="text-sm text-muted-foreground">Para una fiesta, una oficina o tu cafetería.</p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-3">
          {reasons.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex flex-col gap-2 text-sm">
              <Icon aria-hidden className="size-5" />
              <span className="font-medium">{title}</span>
              <span className="text-muted-foreground">{text}</span>
            </li>
          ))}
        </ul>
        <form key={key} noValidate onSubmit={submit} className="flex flex-col gap-6 border-t pt-8">
          <div className="grid gap-4 sm:grid-cols-2">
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
              <Label optional>Empresa</Label>
              <Input name="company" autoComplete="organization" />
            </Field>
            <Field>
              <Label optional>Teléfono</Label>
              <Input name="phone" type="tel" autoComplete="tel" />
            </Field>
          </div>
          <fieldset>
            <legend className="mb-2 text-sm font-medium">Qué necesitas</legend>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {needs.map((n) => (
                <div key={n} className="flex items-center gap-2">
                  <Checkbox id={n} name="needs" value={n} />
                  <Label htmlFor={n}>{n}</Label>
                </div>
              ))}
            </div>
          </fieldset>
          <Field>
            <Label optional>Presupuesto aproximado</Label>
            <Select name="budget">
              <SelectTrigger><SelectValue placeholder="Elige un tramo" /></SelectTrigger>
              <SelectContent>{budgets.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}</SelectContent>
            </Select>
          </Field>
          <div className="flex flex-col gap-2">
            <p id="origen" className="text-sm font-medium">Cómo nos has conocido</p>
            <RadioGroup aria-labelledby="origen" name="source">
              {sources.map((s) => (
                <div key={s} className="flex items-center gap-2">
                  <RadioGroupItem id={s} value={s} />
                  <Label htmlFor={s}>{s}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>
          <Field>
            <Label>Mensaje</Label>
            <FieldDescription>Fecha, número de personas y alergias.</FieldDescription>
            <Textarea name="message" rows={5} required data-error="Cuéntanos qué necesitas" />
            {errors.message && <FieldMessage>{errors.message}</FieldMessage>}
          </Field>
          <div className="flex items-center gap-2">
            <Checkbox id="novedades" name="news" />
            <Label htmlFor="novedades">Quiero recibir las novedades de temporada</Label>
          </div>
          <Button type="submit" className="self-start">Enviar mensaje</Button>
        </form>
      </main>
      <Toaster />
    </div>
  )
}
