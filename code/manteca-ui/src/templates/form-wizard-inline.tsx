import * as React from "react"
import { IconCheck } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Field, FieldDescription, FieldMessage } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Spinner } from "@/components/ui/spinner"
import { Toaster, toast } from "@/components/ui/toast"
import { MinimalHeader, useFormErrors } from "./app-shell"

const titles = ["Dirección de la tienda", "Recogida de pedidos", "Formas de pago", "Publicar"]
const slots = ["De 9 a 14", "De 17 a 20", "Todo el día"]
const payments = ["Tarjeta", "Bizum", "En la tienda"]

/** Plantilla de asistente en línea: los pasos se abren uno debajo de otro y se pueden revisar. */
export default function FormWizardInlineTemplate() {
  const [step, setStep] = React.useState(0)
  const [reached, setReached] = React.useState(0)
  const [url, setUrl] = React.useState("obrador-mayor")
  const [slot, setSlot] = React.useState(slots[0])
  const [paying, setPaying] = React.useState(["Tarjeta"])
  const [noPaying, setNoPaying] = React.useState(false)
  const [checking, setChecking] = React.useState(false)
  const { errors, check } = useFormErrors()
  const timer = React.useRef(0)
  React.useEffect(() => () => clearTimeout(timer.current), [])
  const summaries = [`manteca.app/${url}`, slot, paying.join(", "), ""]

  const next = () => {
    setStep(step + 1)
    setReached((r) => Math.max(r, step + 1))
    // El botón desaparece con el foco dentro: pasa al título del paso siguiente.
    requestAnimationFrame(() => document.getElementById(`paso-${step + 1}`)?.focus())
  }
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (checking || !check(event.currentTarget)) return
    if (step === 0) {
      // Sustituye esta espera por tu comprobación.
      setChecking(true)
      timer.current = window.setTimeout(() => { setChecking(false); next() }, 900)
      return
    }
    if (step === 2 && !paying.length) return setNoPaying(true)
    if (step < titles.length - 1) return next()
    toast.success("Tienda publicada")
  }

  return (
    <div className="min-h-svh bg-background text-foreground">
      <MinimalHeader />
      <main className="mx-auto flex w-full max-w-2xl flex-col gap-8 p-4 md:p-8">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold">Activa la venta en línea</h1>
          <p className="text-sm text-muted-foreground">Cuatro pasos. Puedes volver a cualquiera antes de publicar.</p>
        </div>
        <ol className="flex flex-col gap-2">
          {titles.map((title, i) => {
            const done = i < reached && i !== step
            return (
              <li key={title}>
                <Collapsible open={step === i} onOpenChange={(open) => open && setStep(i)}>
                  <CollapsibleTrigger id={`paso-${i}`} disabled={i > reached} className="h-auto min-h-12 py-2">
                    <span aria-hidden className={`flex size-6 shrink-0 items-center justify-center rounded-full border text-xs ${step === i ? "border-primary bg-primary text-primary-foreground" : ""}`}>
                      {done ? <IconCheck className="size-4" /> : i + 1}
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span>{title}</span>
                      {done && <span className="truncate font-normal text-muted-foreground">{summaries[i]}</span>}
                    </span>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="p-4 text-foreground">
                    <form noValidate onSubmit={submit} className="flex flex-col items-start gap-4">
                      {i === 0 && (
                        <Field className="w-full">
                          <Label>Nombre en la dirección</Label>
                          <FieldDescription>manteca.app/{url || "tu-tienda"}</FieldDescription>
                          <Input name="url" required pattern="[a-z0-9\-]+" data-error="Usa minúsculas, números y guiones" readOnly={checking} value={url} onChange={(e) => setUrl(e.target.value)} />
                          {errors.url && <FieldMessage>{errors.url}</FieldMessage>}
                        </Field>
                      )}
                      {i === 1 && (
                        <RadioGroup aria-label="Horario de recogida" value={slot} onValueChange={setSlot}>
                          {slots.map((s) => (
                            <div key={s} className="flex items-center gap-2">
                              <RadioGroupItem id={s} value={s} />
                              <Label htmlFor={s}>{s}</Label>
                            </div>
                          ))}
                        </RadioGroup>
                      )}
                      {i === 2 && (
                        <fieldset className="flex flex-col gap-2">
                          <legend className="sr-only">Formas de pago</legend>
                          {payments.map((p) => (
                            <div key={p} className="flex items-center gap-2">
                              <Checkbox id={p} checked={paying.includes(p)} onCheckedChange={(on) => { setNoPaying(false); setPaying(on === true ? [...paying, p] : paying.filter((x) => x !== p)) }} />
                              <Label htmlFor={p}>{p}</Label>
                            </div>
                          ))}
                          {noPaying && <p role="alert" className="text-sm text-foreground-danger">Elige al menos una</p>}
                        </fieldset>
                      )}
                      {i === 3 && <p className="text-sm text-muted-foreground">Tu tienda quedará visible en manteca.app/{url}. Podrás ocultarla cuando quieras.</p>}
                      <Button type="submit" aria-disabled={checking || undefined}>
                        {checking && <Spinner size="sm" aria-hidden />}
                        {checking ? "Comprobando…" : i === titles.length - 1 ? "Publicar tienda" : "Continuar"}
                      </Button>
                    </form>
                  </CollapsibleContent>
                </Collapsible>
              </li>
            )
          })}
        </ol>
      </main>
      <Toaster />
    </div>
  )
}
