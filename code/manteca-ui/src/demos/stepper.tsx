import * as React from "react"
import { Stepper } from "@/components/ui/stepper"

const steps = [
  { label: "Cuenta", description: "Tus datos" },
  { label: "Envío", description: "Dirección de entrega" },
  { label: "Pago", description: "Tarjeta o Bizum" },
  { label: "Resumen", description: "Confirma el pedido" },
]

export default function Demo() {
  const [current, setCurrent] = React.useState(2)
  return (
    <div className="flex max-w-3xl flex-col gap-8">
      <Stepper aria-label="Pedido" steps={steps} current={current} onStepClick={setCurrent} />
      <Stepper aria-label="Pedido con error" steps={steps.map((s, i) => (i === 2 ? { ...s, description: "Revisa la tarjeta", error: true } : s))} current={2} />
      <Stepper aria-label="Pedido vertical" orientation="vertical" steps={steps} current={1} />
    </div>
  )
}
