import * as React from "react"
import { IconTrash } from "@tabler/icons-react"
import { Banner } from "@/components/ui/banner"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { Field, FieldMessage } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { NumberInput } from "@/components/ui/number-input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Stepper } from "@/components/ui/stepper"
import { Toaster, toast } from "@/components/ui/toast"
import { MinimalHeader, OrderSummary, Photo, cart, euros, useFormErrors } from "./app-shell"

const steps = [{ label: "Cesta" }, { label: "Envío" }, { label: "Pago" }, { label: "Listo" }]
const methods = ["Tarjeta", "Bizum", "Al recibirlo"]
const initial = Object.fromEntries(cart.map((p) => [p.id, p.units]))
const freeFrom = 100

/** Plantilla de compra por pasos: cesta, envío, pago y confirmación, con el resumen siempre a la vista. */
export default function CheckoutWizardTemplate() {
  const [step, setStep] = React.useState(0)
  const [units, setUnits] = React.useState<Record<string, number>>(initial)
  const [data, setData] = React.useState({ name: "", address: "", city: "" })
  const [method, setMethod] = React.useState(methods[0])
  const { errors, check, clear } = useFormErrors()
  const title = React.useRef<HTMLHeadingElement>(null)
  const moved = React.useRef(false)
  const lines = cart.filter((p) => units[p.id] > 0)
  const subtotal = lines.reduce((sum, p) => sum + p.price * units[p.id], 0)
  const shipping = subtotal >= freeFrom ? 0 : 4.95

  React.useEffect(() => {
    if (moved.current) title.current?.focus()
    moved.current = true
  }, [step])

  const go = (to: number) => {
    clear()
    setStep(to)
  }
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (check(event.currentTarget)) go(step + 1)
  }
  const field = (name: keyof typeof data, label: string, message: string, autoComplete: string) => (
    <Field>
      <Label>{label}</Label>
      <Input name={name} required data-error={message} autoComplete={autoComplete} value={data[name]} onChange={(e) => setData((d) => ({ ...d, [name]: e.target.value }))} />
      {errors[name] && <FieldMessage>{errors[name]}</FieldMessage>}
    </Field>
  )
  const heading = (text: string) => <h2 ref={title} tabIndex={-1} className="rounded-sm text-base font-bold outline-none focus-visible:outline-2 focus-visible:outline-ring">{text}</h2>

  return (
    <div className="min-h-svh bg-background text-foreground">
      <MinimalHeader />
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 p-4 md:p-8">
        <h1 className="text-2xl font-bold">Tu compra</h1>
        <p className="text-sm text-muted-foreground sm:hidden">Paso {step + 1} de {steps.length}: {steps[step].label}</p>
        <Stepper size="sm" className="hidden sm:flex" aria-label="Pasos" steps={steps} current={step} onStepClick={step < 3 ? go : undefined} />
        {step === 3 ? (
          <Empty variant="outline">
            <EmptyHeader>
              <EmptyTitle ref={title} tabIndex={-1} className="outline-none">Pedido confirmado</EmptyTitle>
              <EmptyDescription>Te hemos enviado el resumen. Sale mañana.</EmptyDescription>
            </EmptyHeader>
            <EmptyContent><Button onClick={() => { setUnits(initial); go(0) }}>Volver a la tienda</Button></EmptyContent>
          </Empty>
        ) : !lines.length ? (
          <Empty variant="outline">
            <EmptyHeader>
              <EmptyTitle>Tu cesta está vacía</EmptyTitle>
              <EmptyDescription>Añade algo antes de seguir.</EmptyDescription>
            </EmptyHeader>
            <EmptyContent><Button onClick={() => setUnits(initial)}>Recuperar la cesta</Button></EmptyContent>
          </Empty>
        ) : (
          <div className="grid grid-cols-4 gap-8 md:grid-cols-8 lg:grid-cols-12">
            <form noValidate onSubmit={submit} className="col-span-4 flex flex-col gap-6 md:col-span-8 lg:col-span-7">
              {step === 0 && (
                <>
                  <Banner variant={shipping ? "info" : "success"} size="sm">
                    {shipping ? `Te faltan ${euros(freeFrom - subtotal)} para el envío gratis.` : "Tienes el envío gratis."}
                  </Banner>
                  {heading("Revisa tu cesta")}
                  <ul className="flex flex-col divide-y">
                    {lines.map((p) => (
                      <li key={p.id} className="flex gap-4 py-4 first:pt-0">
                        <span className="size-20 shrink-0 overflow-hidden rounded-md"><Photo name={p.photo} ratio={1} /></span>
                        <div className="flex min-w-0 flex-1 flex-col gap-2 text-sm">
                          <div className="flex justify-between gap-4">
                            <div className="flex flex-col">
                              <span className="font-medium">{p.name}</span>
                              <span className="text-muted-foreground">{p.detail}</span>
                            </div>
                            <span className="font-medium tabular-nums">{euros(p.price * units[p.id])}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <NumberInput size="sm" className="w-28" aria-label={`Unidades de ${p.name}`} min={1} max={20} value={units[p.id]} onValueChange={(v) => setUnits((u) => ({ ...u, [p.id]: v }))} />
                            <Button variant="ghost" size="icon-sm" aria-label={`Quitar ${p.name}`} onClick={() => { setUnits((u) => ({ ...u, [p.id]: 0 })); title.current?.focus() }}><IconTrash aria-hidden /></Button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </>
              )}
              {step === 1 && (
                <>
                  {heading("Dónde lo enviamos")}
                  {field("name", "Nombre y apellidos", "Escribe tu nombre", "name")}
                  {field("address", "Dirección", "Escribe la dirección", "street-address")}
                  {field("city", "Ciudad", "Escribe la ciudad", "address-level2")}
                </>
              )}
              {step === 2 && (
                <>
                  {heading("Cómo quieres pagar")}
                  <RadioGroup aria-label="Forma de pago" value={method} onValueChange={setMethod}>
                    {methods.map((m) => (
                      <div key={m} className="flex items-center gap-2">
                        <RadioGroupItem id={m} value={m} />
                        <Label htmlFor={m}>{m}</Label>
                      </div>
                    ))}
                  </RadioGroup>
                </>
              )}
              <div className="flex gap-2">
                <Button type="submit">{step === 2 ? "Confirmar pedido" : "Continuar"}</Button>
                {step > 0 && <Button variant="secondary" onClick={() => go(step - 1)}>Atrás</Button>}
              </div>
            </form>
            <aside aria-label="Resumen del pedido" className="col-span-4 md:col-span-8 lg:col-span-4 lg:col-start-9">
              <Card>
                <h2 className="text-base font-bold">Resumen</h2>
                <OrderSummary units={units} shipping={shipping} />
              </Card>
            </aside>
          </div>
        )}
      </main>
      <Toaster />
    </div>
  )
}
