import * as React from "react"
import { IconLock } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { ChoiceCard, ChoiceCardContent, ChoiceCardDescription, ChoiceCardTitle } from "@/components/ui/choice-card"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Field, FieldMessage } from "@/components/ui/field"
import { FormSection } from "@/components/ui/form-section"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Link } from "@/components/ui/link"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Toaster, toast } from "@/components/ui/toast"
import { MinimalHeader, OrderSummary, cart, useFormErrors } from "./app-shell"

const deliveries = [
  { value: "shop", title: "Recogida en tienda", description: "Gratis. Mañana a partir de las 9.", price: 0 },
  { value: "home", title: "A domicilio", description: "4,95 €. En 2 o 3 días.", price: 4.95 },
]
const units = Object.fromEntries(cart.map((p) => [p.id, p.units]))

/** Plantilla de pago en una página: datos a un lado y resumen del pedido al otro (arriba en móvil). */
export default function PaymentFormTemplate() {
  const { errors, check } = useFormErrors()
  const [delivery, setDelivery] = React.useState("shop")
  const shipping = deliveries.find((d) => d.value === delivery)!.price
  const field = (name: string, label: string, message: string, props: React.ComponentProps<typeof Input> = {}, className?: string) => (
    <Field className={className}>
      <Label>{label}</Label>
      <Input name={name} required data-error={message} {...props} />
      {errors[name] && <FieldMessage>{errors[name]}</FieldMessage>}
    </Field>
  )
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (check(event.currentTarget)) toast.success("Pago aceptado")
  }
  return (
    <div className="min-h-svh bg-background text-foreground">
      <MinimalHeader><Link href="?t=checkout-wizard">Volver a la cesta</Link></MinimalHeader>
      <main className="mx-auto grid w-full max-w-6xl grid-cols-4 gap-8 p-4 md:grid-cols-8 md:p-8 lg:grid-cols-12">
        <h1 className="col-span-4 text-2xl font-bold md:col-span-8 lg:col-span-12">Pagar pedido</h1>
        <aside aria-label="Resumen del pedido" className="col-span-4 md:col-span-8 lg:order-last lg:col-span-4 lg:col-start-9">
          <Collapsible defaultOpen className="lg:sticky lg:top-8">
            <CollapsibleTrigger>Resumen del pedido</CollapsibleTrigger>
            <CollapsibleContent className="p-4 text-foreground">
              <OrderSummary units={units} shipping={shipping} />
            </CollapsibleContent>
          </Collapsible>
        </aside>
        <form noValidate onSubmit={submit} className="col-span-4 flex flex-col gap-8 md:col-span-8 lg:col-span-7">
          <FormSection title="Contacto">
            {field("email", "Correo", "Escribe un correo como nombre@ejemplo.com", { type: "email", autoComplete: "email" })}
          </FormSection>
          <FormSection title="Entrega" divider>
            <RadioGroup aria-label="Forma de entrega" value={delivery} onValueChange={setDelivery} className="grid gap-2 sm:grid-cols-2">
              {deliveries.map((d) => (
                <ChoiceCard key={d.value} size="sm">
                  <RadioGroupItem value={d.value} />
                  <ChoiceCardContent>
                    <ChoiceCardTitle>{d.title}</ChoiceCardTitle>
                    <ChoiceCardDescription>{d.description}</ChoiceCardDescription>
                  </ChoiceCardContent>
                </ChoiceCard>
              ))}
            </RadioGroup>
            {delivery === "home" && (
              <div className="grid gap-4 sm:grid-cols-3">
                {field("address", "Dirección", "Escribe la dirección", { autoComplete: "street-address" }, "sm:col-span-3")}
                {field("zip", "Código postal", "Son 5 números", { autoComplete: "postal-code", inputMode: "numeric", pattern: "[0-9]{5}" })}
                {field("city", "Ciudad", "Escribe la ciudad", { autoComplete: "address-level2" }, "sm:col-span-2")}
              </div>
            )}
          </FormSection>
          <FormSection title="Tarjeta" description="Los datos viajan cifrados." divider>
            <div className="grid grid-cols-2 gap-4">
              {field("card", "Número", "Escribe los 16 números", { autoComplete: "cc-number", inputMode: "numeric", pattern: "[0-9 ]{16,19}" }, "col-span-2")}
              {field("expiry", "Caducidad (MM/AA)", "Escribe mes y año, como 08/28", { autoComplete: "cc-exp", pattern: "(0[1-9]|1[0-2])/[0-9]{2}" })}
              {field("cvc", "CVC", "Son 3 o 4 números", { autoComplete: "cc-csc", inputMode: "numeric", pattern: "[0-9]{3,4}" })}
              {field("holder", "Titular", "Escribe el nombre de la tarjeta", { autoComplete: "cc-name" }, "col-span-2")}
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="guardar" name="save" />
              <Label htmlFor="guardar">Guardar la tarjeta para la próxima vez</Label>
            </div>
          </FormSection>
          <Button type="submit" size="lg"><IconLock aria-hidden />Pagar pedido</Button>
        </form>
      </main>
      <Toaster />
    </div>
  )
}
