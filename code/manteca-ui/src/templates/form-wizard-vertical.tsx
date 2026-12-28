import * as React from "react"
import { Button } from "@/components/ui/button"
import { DescriptionItem, DescriptionList } from "@/components/ui/description-list"
import { Field, FieldDescription, FieldMessage } from "@/components/ui/field"
import { FileUpload, FileUploadItem } from "@/components/ui/file-upload"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { NumberInput } from "@/components/ui/number-input"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Stepper } from "@/components/ui/stepper"
import { Textarea } from "@/components/ui/textarea"
import { Toaster, toast } from "@/components/ui/toast"
import { MinimalHeader, euros, useFormErrors } from "./app-shell"

const steps = [{ label: "Producto" }, { label: "Fotos" }, { label: "Precio y existencias" }, { label: "Publicar" }]
const hints = ["Nombre, categoría y descripción.", "La primera será la portada.", "Lo que cuesta y cuánto tienes.", "Revisa antes de ponerlo a la venta."]
const categories = ["Pan", "Bollería", "Tartas", "Menaje"]
const first = { name: "Hogaza de masa madre", category: "Pan", text: "Trigo y centeno, 24 horas de fermentación.", price: 4.8, stock: 30 }

/** Plantilla de asistente vertical: pasos a un lado, un bloque por paso y el avance siempre a la vista. */
export default function FormWizardVerticalTemplate() {
  const [step, setStep] = React.useState(0)
  const [values, setValues] = React.useState(first)
  const [photos, setPhotos] = React.useState([{ name: "hogaza-portada.jpg", detail: "820 kB" }])
  const { errors, check, clear } = useFormErrors()
  const form = React.useRef<HTMLFormElement>(null)
  const moved = React.useRef(false)
  const set = <K extends keyof typeof first>(key: K, value: (typeof first)[K]) => setValues((v) => ({ ...v, [key]: value }))
  const last = step === steps.length - 1

  React.useEffect(() => {
    if (moved.current) form.current?.focus()
    moved.current = true
  }, [step])

  const go = (to: number) => {
    clear()
    setStep(to)
  }
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!check(event.currentTarget)) return
    if (!last) return go(step + 1)
    toast.success("Producto publicado")
  }

  return (
    <div className="min-h-svh bg-background text-foreground">
      <MinimalHeader><Button variant="ghost" size="sm" onClick={() => toast.success("Borrador guardado")}>Guardar borrador</Button></MinimalHeader>
      <main className="mx-auto grid w-full max-w-6xl grid-cols-4 gap-8 p-4 md:grid-cols-8 md:p-8 lg:grid-cols-12">
        <div className="col-span-4 flex flex-col gap-4 md:col-span-8 lg:col-span-3">
          <h1 className="text-2xl font-bold">Nuevo producto</h1>
          <Progress size="sm" value={((step + 1) / steps.length) * 100} aria-label="Avance" />
          <p className="text-sm text-muted-foreground lg:hidden">Paso {step + 1} de {steps.length}: {steps[step].label}</p>
          <Stepper orientation="vertical" size="sm" className="hidden lg:flex" aria-label="Pasos" steps={steps} current={step} onStepClick={go} />
        </div>
        <form ref={form} noValidate onSubmit={submit} tabIndex={-1} aria-label={`Paso ${step + 1} de ${steps.length}: ${steps[step].label}`} className="col-span-4 flex max-w-2xl flex-col gap-6 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:col-span-8 lg:col-span-7 lg:col-start-5">
          <div className="flex flex-col gap-1">
            <h2 className="text-base font-bold">{steps[step].label}</h2>
            <p className="text-sm text-muted-foreground">{hints[step]}</p>
          </div>
          {step === 0 && (
            <>
              <Field>
                <Label>Nombre</Label>
                <Input name="name" required data-error="Ponle un nombre" value={values.name} onChange={(e) => set("name", e.target.value)} />
                {errors.name && <FieldMessage>{errors.name}</FieldMessage>}
              </Field>
              <Field>
                <Label>Categoría</Label>
                <Select value={values.category} onValueChange={(v) => set("category", v)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{categories.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                </Select>
              </Field>
              <Field>
                <Label>Descripción</Label>
                <Textarea name="text" rows={4} required data-error="Describe el producto en una frase" value={values.text} onChange={(e) => set("text", e.target.value)} />
                {errors.text && <FieldMessage>{errors.text}</FieldMessage>}
              </Field>
            </>
          )}
          {step === 1 && (
            <div className="flex flex-col gap-3">
              <FileUpload accept="image/*" multiple maxSize={5_000_000} hint="JPG o PNG, hasta 5 MB" onFiles={(files) => setPhotos((p) => [...p, ...files.map((f) => ({ name: f.name, detail: `${Math.round(f.size / 1000)} kB` }))])} onReject={() => toast.danger("Solo imágenes de hasta 5 MB")}>
                Arrastra fotos o selecciónalas
              </FileUpload>
              <ul className="flex flex-col gap-2">
                {photos.map((p, i) => <FileUploadItem key={`${p.name}-${i}`} name={p.name} detail={p.detail} onRemove={() => setPhotos((all) => all.filter((_, x) => x !== i))} />)}
              </ul>
            </div>
          )}
          {step === 2 && (
            <div className="grid gap-4 sm:grid-cols-2">
              <Field>
                <Label>Precio (€)</Label>
                <NumberInput value={values.price} min={0} step={0.1} onValueChange={(v) => set("price", v)} />
              </Field>
              <Field>
                <Label>Unidades al día</Label>
                <FieldDescription>0 lo marca como agotado.</FieldDescription>
                <NumberInput value={values.stock} min={0} onValueChange={(v) => set("stock", v)} />
              </Field>
            </div>
          )}
          {last && (
            <DescriptionList variant="divided">
              <DescriptionItem term="Nombre">{values.name}</DescriptionItem>
              <DescriptionItem term="Categoría">{values.category}</DescriptionItem>
              <DescriptionItem term="Descripción">{values.text}</DescriptionItem>
              <DescriptionItem term="Fotos">{photos.length}</DescriptionItem>
              <DescriptionItem term="Precio">{euros(values.price)}</DescriptionItem>
              <DescriptionItem term="Unidades al día">{values.stock}</DescriptionItem>
            </DescriptionList>
          )}
          <div className="flex items-center justify-between gap-2 border-t pt-4">
            {step > 0 ? <Button variant="secondary" onClick={() => go(step - 1)}>Atrás</Button> : <span />}
            <Button type="submit">{last ? "Publicar producto" : "Siguiente"}</Button>
          </div>
        </form>
      </main>
      <Toaster />
    </div>
  )
}
