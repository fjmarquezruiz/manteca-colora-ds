import * as React from "react"
import { IconPlus } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { DatePicker } from "@/components/ui/date-picker"
import { DescriptionItem, DescriptionList } from "@/components/ui/description-list"
import { Dialog, DialogBody, DialogContent, DialogDescription, DialogFooter, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { Field, FieldDescription, FieldMessage } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { PageHeader } from "@/components/ui/page-header"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Stepper } from "@/components/ui/stepper"
import { Toaster, toast } from "@/components/ui/toast"
import { AppShell, useFormErrors } from "./app-shell"

const steps = [{ label: "Informe" }, { label: "Envío" }, { label: "Revisión" }]
const parts = ["Ventas del periodo", "Productos más vendidos", "Mermas", "Horas punta"]
const frequencies = ["Cada día", "Cada lunes", "Cada día 1"]
const first = { name: "Resumen semanal", parts: parts.slice(0, 2), start: new Date(2027, 0, 4) as Date | undefined, frequency: frequencies[1], email: "ana@ejemplo.com" }

/** Plantilla de asistente dentro de un diálogo: tres pasos cortos sin salir de la página. */
export default function FormWizardDialogTemplate() {
  const [open, setOpen] = React.useState(true)
  const [step, setStep] = React.useState(0)
  const [values, setValues] = React.useState(first)
  const [done, setDone] = React.useState<string>()
  const [noParts, setNoParts] = React.useState(false)
  const { errors, check, clear } = useFormErrors()
  const body = React.useRef<HTMLDivElement>(null)
  const moved = React.useRef(false)
  const set = <K extends keyof typeof first>(key: K, value: (typeof first)[K]) => setValues((v) => ({ ...v, [key]: value }))

  React.useEffect(() => {
    if (moved.current) body.current?.focus()
    moved.current = true
  }, [step])

  const change = (next: boolean) => {
    setOpen(next)
    if (!next) return
    moved.current = false
    setStep(0)
    setValues(first)
    setNoParts(false)
    clear()
  }
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!check(event.currentTarget)) return
    if (step === 0 && !values.parts.length) return setNoParts(true)
    if (step < steps.length - 1) return setStep(step + 1)
    setDone(values.name)
    setOpen(false)
    toast.success("Informe programado")
  }

  return (
    <AppShell current="">
      <PageHeader
        title="Informes"
        actions={
          <Dialog open={open} onOpenChange={change}>
            <DialogTrigger asChild><Button><IconPlus aria-hidden />Programar informe</Button></DialogTrigger>
            <DialogContent size="xl">
              <DialogTitle>Programar informe</DialogTitle>
              <DialogDescription>Paso {step + 1} de {steps.length}: {steps[step].label}</DialogDescription>
              <Stepper size="sm" className="hidden sm:block" aria-label="Pasos" steps={steps} current={step} onStepClick={setStep} />
              <form noValidate onSubmit={submit} className="contents">
                <DialogBody ref={body} tabIndex={-1} className="flex flex-col gap-4 outline-none">
                  {step === 0 && (
                    <>
                      <Field>
                        <Label>Nombre del informe</Label>
                        <Input name="name" required data-error="Ponle un nombre" value={values.name} onChange={(e) => set("name", e.target.value)} />
                        {errors.name && <FieldMessage>{errors.name}</FieldMessage>}
                      </Field>
                      <fieldset className="flex flex-col gap-2" aria-describedby={noParts ? "sin-apartados" : undefined}>
                        <legend className="mb-2 text-sm font-medium">Qué incluye</legend>
                        {parts.map((p) => (
                          <div key={p} className="flex items-center gap-2">
                            <Checkbox id={p} checked={values.parts.includes(p)} onCheckedChange={(on) => { setNoParts(false); set("parts", on === true ? [...values.parts, p] : values.parts.filter((x) => x !== p)) }} />
                            <Label htmlFor={p}>{p}</Label>
                          </div>
                        ))}
                        {noParts && <p id="sin-apartados" role="alert" className="text-sm text-foreground-danger">Elige al menos un apartado</p>}
                      </fieldset>
                    </>
                  )}
                  {step === 1 && (
                    <>
                      <Field>
                        <Label>Primer envío</Label>
                        <DatePicker value={values.start} onValueChange={(d) => set("start", d as Date | undefined)} />
                      </Field>
                      <div className="flex flex-col gap-2">
                        <p id="frecuencia" className="text-sm font-medium">Frecuencia</p>
                        <RadioGroup aria-labelledby="frecuencia" value={values.frequency} onValueChange={(v) => set("frequency", v)}>
                          {frequencies.map((f) => (
                            <div key={f} className="flex items-center gap-2">
                              <RadioGroupItem id={f} value={f} />
                              <Label htmlFor={f}>{f}</Label>
                            </div>
                          ))}
                        </RadioGroup>
                      </div>
                      <Field>
                        <Label>Correo de destino</Label>
                        <FieldDescription>Llega en PDF.</FieldDescription>
                        <Input name="email" type="email" required data-error="Escribe un correo como nombre@ejemplo.com" value={values.email} onChange={(e) => set("email", e.target.value)} />
                        {errors.email && <FieldMessage>{errors.email}</FieldMessage>}
                      </Field>
                    </>
                  )}
                  {step === 2 && (
                    <DescriptionList variant="divided">
                      <DescriptionItem term="Nombre">{values.name}</DescriptionItem>
                      <DescriptionItem term="Incluye">{values.parts.join(", ")}</DescriptionItem>
                      <DescriptionItem term="Primer envío">{values.start?.toLocaleDateString("es-ES", { day: "numeric", month: "long" }) ?? "Sin fecha"}</DescriptionItem>
                      <DescriptionItem term="Frecuencia">{values.frequency}</DescriptionItem>
                      <DescriptionItem term="Destino">{values.email}</DescriptionItem>
                    </DescriptionList>
                  )}
                </DialogBody>
                <DialogFooter>
                  {step > 0 && <Button variant="secondary" onClick={() => setStep(step - 1)}>Atrás</Button>}
                  <Button type="submit">{step === steps.length - 1 ? "Programar informe" : "Siguiente"}</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        }
      />
      <Empty variant="outline">
        <EmptyHeader>
          <EmptyTitle>{done ?? "Todavía no hay informes"}</EmptyTitle>
          <EmptyDescription>{done ? "Programado. Te llegará por correo." : "Programa uno y te llegará por correo."}</EmptyDescription>
        </EmptyHeader>
      </Empty>
      <Toaster />
    </AppShell>
  )
}
